import { tokens } from './TokenTable';

const roles: Record<string, string> = { title: 'Título', body: 'Corpo', label: 'Rótulo', meta: 'Metadado' };
const styles = [...new Set(tokens.filter((t) => t.path[0] === 'typography').map((t) => t.path.slice(1, 3).join('-')))];
const val = (s: string, p: string) => tokens.find((t) => t.name === `cj-theme-typography-${s}-${p}`)?.value;

export function TypeScale() {
  return (
    <table className="cj-table">
      <thead><tr><th scope="col">Estilo</th><th scope="col">Amostra</th><th scope="col">Família</th><th scope="col">Tamanho / linha</th><th scope="col">Peso</th></tr></thead>
      <tbody>
        {styles.map((s) => {
          const [role, size] = s.split('-');
          return (
            <tr key={s}>
              <td>{roles[role] ?? role} {size.toUpperCase()}<br /><code>.cj-typography-{s}</code></td>
              <td><span className={`cj-typography-${s}`}>Jogo do mês</span></td>
              <td>{String(val(s, 'font-family')).split(',')[0].replace(/"/g, '')}</td>
              <td>{String(val(s, 'font-size'))} / {String(val(s, 'line-height'))}</td>
              <td>{String(val(s, 'font-weight'))}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
