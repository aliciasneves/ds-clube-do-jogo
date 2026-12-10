// Build dos tokens: DTCG JSON → CSS custom properties + JSON resolvido.
// O identificador de camada (theme / component) é adicionado pela pasta, não digitado à mão.
import StyleDictionary from 'style-dictionary';

const tierOf = (token) =>
  token.filePath.includes('tokens/components/') ? 'component'
  : token.filePath.includes('tokens/usage/') ? 'theme'
  : 'definition';

StyleDictionary.registerTransform({
  name: 'name/cj-tier',
  type: 'name',
  transform: (token) => {
    const tier = tierOf(token);
    const id = tier === 'definition' ? '' : `${tier}-`;
    return `cj-${id}${token.path.join('-')}`;
  },
});

StyleDictionary.registerTransform({
  name: 'value/cubic-bezier',
  type: 'value',
  transitive: true,
  filter: (t) => (t.$type ?? t.type) === 'cubicBezier',
  transform: (t) => {
    const v = t.$value ?? t.value;
    return Array.isArray(v) ? `cubic-bezier(${v.join(', ')})` : v;
  },
});

// Espaçamento, tamanhos e raios: escritos em px no JSON, gerados em rem.
// Assim acompanham o tamanho de letra escolhido no sistema. Bordas finas ficam em px.
const REM_GROUPS = ['spacing', 'size', 'radius'];
StyleDictionary.registerTransform({
  name: 'size/cj-rem',
  type: 'value',
  filter: (t) => (t.$type ?? t.type) === 'dimension' && REM_GROUPS.includes(t.path[0]) && /^-?[\d.]+px$/.test(String(t.$value ?? t.value)),
  transform: (t) => {
    const px = parseFloat(t.$value ?? t.value);
    return px === 0 ? '0' : `${+(px / 16).toFixed(4)}rem`;
  },
});

// Classes utilitárias de tipografia (composite de tier 2: typography-[intenção]-[tamanho])
StyleDictionary.registerFormat({
  name: 'css/typography-classes',
  format: ({ dictionary }) => {
    const groups = {};
    for (const t of dictionary.allTokens) {
      if (t.path[0] !== 'typography') continue;
      const key = t.path.slice(1, 3).join('-');
      (groups[key] ??= []).push(t);
    }
    let out = '/* Gerado por scripts/build-tokens.mjs — não edite à mão */\n';
    for (const [key, toks] of Object.entries(groups)) {
      out += `.cj-typography-${key} {\n`;
      for (const t of toks) out += `  ${t.path.at(-1)}: var(--${t.name});\n`;
      out += '}\n';
    }
    return out;
  },
});

const sd = new StyleDictionary({
  source: ['tokens/**/*.json'],
  usesDtcg: true,
  log: { verbosity: 'default' },
  platforms: {
    css: {
      transforms: ['attribute/cti', 'name/cj-tier', 'value/cubic-bezier', 'size/cj-rem', 'color/css'],
      buildPath: 'src/generated/tokens/',
      files: [
        {
          destination: 'tokens.css',
          format: 'css/variables',
          options: { outputReferences: true, selector: ':root, [data-theme="roxo"]' },
        },
        { destination: 'typography.css', format: 'css/typography-classes' },
      ],
    },
    json: {
      transforms: ['attribute/cti', 'name/cj-tier', 'value/cubic-bezier', 'size/cj-rem'],
      buildPath: 'src/generated/tokens/',
      files: [{ destination: 'tokens.json', format: 'json/flat' }],
    },
    docs: {
      transforms: ['attribute/cti', 'name/cj-tier', 'value/cubic-bezier', 'size/cj-rem'],
      buildPath: 'src/generated/tokens/',
      files: [
        {
          destination: 'tokens.meta.json',
          format: 'custom/meta',
        },
      ],
    },
  },
});

StyleDictionary.registerFormat({
  name: 'custom/meta',
  format: ({ dictionary }) =>
    JSON.stringify(
      dictionary.allTokens.map((t) => ({
        name: t.name,
        path: t.path,
        tier: tierOf(t),
        type: t.$type ?? t.type,
        value: t.$value ?? t.value,
        ref: typeof t.original.$value === 'string' && t.original.$value.startsWith('{') ? t.original.$value : null,
        description: t.$description ?? t.comment ?? '',
      })),
      null,
      2,
    ),
});

await sd.buildAllPlatforms();

