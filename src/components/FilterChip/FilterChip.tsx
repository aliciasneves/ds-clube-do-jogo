import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { IconChevronDown } from '@tabler/icons-react';
import { Menu } from '../Menu/Menu';
import { pressable } from '../../motion/motion';
import './FilterChip.css';

export interface FilterOption {
  value: string;
  label: string;
  icon?: ReactNode;
}

export interface FilterChipProps {
  /** Nome do filtro (“Plataforma”). Aparece no chip enquanto nada está escolhido. */
  label: string;
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
  /** Valor que significa “sem filtro”. */
  emptyValue?: string;
  /** Ícone no lugar do texto (ex.: alternar visualização). O `label` vira o nome acessível. */
  icon?: ReactNode;
}

/** Chip que abre um menu de vidro com as opções do filtro. Com valor escolhido, mostra o valor e fica realçado. */
export function FilterChip({ label, options, value, onChange, emptyValue = options[0]?.value, icon }: FilterChipProps) {
  const current = options.find((o) => o.value === value);
  const active = value !== emptyValue;
  const text = active && current ? current.label : label;
  return (
    <Menu
      label={label}
      selection="single"
      sections={[{ items: options.map((o) => ({ key: o.value, label: o.label, icon: o.icon, checked: o.value === value, onSelect: () => onChange(o.value) })) }]}
      trigger={(props, open) => (
        <motion.button
          {...props}
          {...pressable}
          type="button"
          aria-label={icon ? `${label}: ${current?.label ?? ''}` : active ? `${label}: ${text}` : undefined}
          className={`cj-filter-chip${active ? ' cj-filter-chip--active' : ''}${icon ? ' cj-filter-chip--icon' : ''}${open ? ' is-open' : ''}`}
        >
          {icon ? <span aria-hidden="true" className="cj-filter-chip__icon">{current?.icon ?? icon}</span> : <span>{text}</span>}
          <IconChevronDown aria-hidden="true" size={16} stroke={2} className="cj-filter-chip__chevron" />
        </motion.button>
      )}
    />
  );
}
