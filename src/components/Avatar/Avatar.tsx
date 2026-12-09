import './Avatar.css';

export interface AvatarProps {
  /** Nome completo — usado como nome acessível. */
  name: string;
  initials: string;
  /** Matiz (0–360) do fundo pastel gerado por pessoa. */
  hue?: number;
  src?: string;
  size?: 24 | 28 | 32 | 44;
  /** Decorativo quando o nome já aparece ao lado (evita leitura duplicada). */
  decorative?: boolean;
}

/** Avatar com iniciais. Fundo pastel (L 72%) + texto escuro garante ≥ 7:1 para qualquer matiz. */
export function Avatar({ name, initials, hue = 265, src, size = 44, decorative }: AvatarProps) {
  const a11y = decorative ? { 'aria-hidden': true as const } : { role: 'img', 'aria-label': name };
  return (
    <span className="cj-avatar" style={{ ['--avatar-size' as string]: `${size / 16}rem`, ['--avatar-hue' as string]: hue }} {...a11y}>
      {src ? <img src={src} alt="" /> : <span className="cj-avatar__initials">{initials}</span>}
    </span>
  );
}

export interface AvatarGroupProps {
  people: Pick<AvatarProps, 'name' | 'initials' | 'hue' | 'src'>[];
  total?: number;
  max?: number;
  size?: 24 | 28;
}

/** Pilha de avatares. Exposta como uma única imagem com resumo (“Ana, Bruno e mais 13”). */
export function AvatarGroup({ people, total = people.length, max = 4, size = 24 }: AvatarGroupProps) {
  const shown = people.slice(0, max);
  const rest = total - shown.length;
  const summary = shown.map((p) => p.name.split(' ')[0]).join(', ') + (rest > 0 ? ` e mais ${rest}` : '');
  return (
    <span className="cj-avatar-group" role="img" aria-label={summary}>
      {shown.map((p) => <Avatar key={p.name} {...p} size={size} decorative />)}
      {rest > 0 && <span className="cj-avatar cj-avatar--more" aria-hidden="true" style={{ ['--avatar-size' as string]: `${size / 16}rem` }}>+{rest}</span>}
    </span>
  );
}
