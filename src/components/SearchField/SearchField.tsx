import { useId, useRef, type InputHTMLAttributes } from 'react';
import { IconSearch, IconX } from '@tabler/icons-react';
import './SearchField.css';

export interface SearchFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'type'> {
  /** Rótulo do campo. Fica visualmente oculto, mas é o nome acessível (não confie só no placeholder). */
  label: string;
  value: string;
  onChange: (value: string) => void;
  clearLabel?: string;
}

/**
 * Busca com `role="search"` (landmark), `<label>` real e botão de limpar.
 * Esc limpa o campo; ao limpar, o foco volta ao input.
 */
export function SearchField({ label, value, onChange, clearLabel = 'Limpar busca', placeholder, ...rest }: SearchFieldProps) {
  const id = useId();
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div role="search" className="cj-search">
      <label htmlFor={id} className="cj-visually-hidden">{label}</label>
      <IconSearch aria-hidden="true" size={20} stroke={2} className="cj-search__icon" />
      <input
        ref={ref}
        id={id}
        type="search"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && value) {
            e.preventDefault();
            onChange('');
          }
        }}
        autoComplete="off"
        enterKeyHint="search"
        className="cj-search__input"
        {...rest}
      />
      {value && (
        <button
          type="button"
          aria-label={clearLabel}
          className="cj-search__clear"
          onClick={() => {
            onChange('');
            ref.current?.focus();
          }}
        >
          <IconX aria-hidden="true" size={20} stroke={2} />
        </button>
      )}
    </div>
  );
}
