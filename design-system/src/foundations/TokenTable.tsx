import { useEffect, useState } from 'react';
import meta from '../generated/tokens/tokens.meta.json';
import contrast from '../generated/tokens/contrast.json';
import './foundations.css';

export type Tok = (typeof meta)[number];
export const tokens = meta as Tok[];

export const byPrefix = (prefix: string, tier?: string) =>
  tokens.filter((t) => t.name.startsWith(prefix) && (!tier || t.tier === tier));

/** Mostra rem com o equivalente em px: “1rem · 16px”. */
const fmt = (v: unknown) => {
  const m = /^(-?[\d.]+)rem$/.exec(String(v));
  return m ? `${v} · ${+(parseFloat(m[1]) * 16).toFixed(2)}px` : String(v);
};

const refName = (ref: string | null) => (ref ? ref.replace(/[{}]/g, '') : '—');

export function Swatches({ list, base = 'var(--cj-theme-color-background-default)' }: { list: Tok[]; base?: string }) {
  return (
    <table className="cj-table cj-swatch-table">
      <thead><tr><th scope="col">Amostra</th><th scope="col">Token</th><th scope="col">Uso</th></tr></thead>
      <tbody>
        {list.map((t) => (
          <tr key={t.name}>
            <td>
              <span className="cj-swatch__chip" style={{ background: base }} aria-hidden="true">
                <span style={{ background: `var(--${t.name})` }} />
              </span>
            </td>
            <td>
              <code className="cj-swatch__name">--{t.name}</code>
              <span className="cj-swatch__ref"><LiveValue name={t.name} fallback={t.value} /></span>
            </td>
            <td>{t.description ?? '—'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Tema do <html>, atualizado quando a barra do Storybook troca. */
function useTheme() {
  const read = () => document.documentElement.dataset.theme ?? 'roxo';
  const [theme, setTheme] = useState(read);
  useEffect(() => {
    const obs = new MutationObserver(() => setTheme(read()));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => obs.disconnect();
  }, []);
  return theme;
}

/** Valor atual do token no tema escolhido (não o do roxo). */
function LiveValue({ name, fallback }: { name: string; fallback: unknown }) {
  const theme = useTheme();
  const [value, setValue] = useState(String(fallback));
  useEffect(() => {
    const v = getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim();
    if (v) setValue(v);
  }, [name, theme]);
  return <>{value}</>;
}

export function ContrastTable() {
  const theme = useTheme();
  const rows = contrast.filter((r) => r.theme === theme);
  return (
    <table className="cj-table">
      <caption>Pares conteúdo/superfície no tema {theme}. O build (`npm run tokens`) verifica os pares em todos os temas e falha se algum ficar abaixo do mínimo.</caption>
      <thead>
        <tr><th scope="col">Amostra</th><th scope="col">Conteúdo</th><th scope="col">Superfície</th><th scope="col">Razão</th><th scope="col">Mínimo</th><th scope="col">Critério</th></tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.fg + r.bg}>
            <td>
              {r.criterion === '1.4.3' ? (
                <span className="cj-sample" style={{ background: `var(--${r.bg})`, color: `var(--${r.fg})`, borderColor: 'transparent' }}>Aa</span>
              ) : (
                /* Pares não textuais (borda, foco): amostra como contorno, não como texto */
                <span className="cj-sample" aria-hidden="true" style={{ background: `var(--${r.bg})`, border: `2px solid var(--${r.fg})` }} />
              )}
            </td>
            <td><code>{r.fg.replace('cj-theme-color-', '')}</code></td>
            <td><code>{r.bg.replace('cj-theme-color-', '')}</code></td>
            <td><strong>{r.ratio.toFixed(2)}:1</strong></td>
            <td>{r.min}:1</td>
            <td>{r.criterion} {r.pass ? '✔' : '✘'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function ValueTable({ list, preview }: { list: Tok[]; preview?: (t: Tok) => React.ReactNode }) {
  return (
    <table className="cj-table">
      <thead><tr>{preview && <th scope="col">Amostra</th>}<th scope="col">Token</th><th scope="col">Referência</th><th scope="col">Valor</th></tr></thead>
      <tbody>
        {list.map((t) => (
          <tr key={t.name}>
            {preview && <td>{preview(t)}</td>}
            <td><code>--{t.name}</code></td>
            <td><code>{refName(t.ref)}</code></td>
            <td>{fmt(t.value)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Galeria da paleta: amostras agrupadas por família, com nome e valor. */
export function Palette({ families }: { families: { title: string; prefix: string[] }[] }) {
  return (
    <div className="cj-palette">
      {families.map((f) => {
        const list = f.prefix.flatMap((p) => byPrefix(p));
        return (
          <section key={f.title} className="cj-palette__family">
            <h3 className="cj-palette__title">{f.title}</h3>
            <ul className="cj-palette__grid">
              {list.map((t) => (
                <li key={t.name} className="cj-palette__item">
                  <span className="cj-palette__chip" aria-hidden="true"><span style={{ background: `var(--${t.name})` }} /></span>
                  <span className="cj-palette__name">{t.name.replace('cj-color-', '').replace(/-alpha-/, ' ').replace(/-/g, ' ')}</span>
                  <span className="cj-palette__value"><LiveValue name={t.name} fallback={t.value} /></span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
