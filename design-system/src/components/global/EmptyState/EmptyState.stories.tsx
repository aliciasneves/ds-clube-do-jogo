import type { Meta, StoryObj } from '@storybook/react';
import { IconBookmark, IconSearch } from '../../../icons';
import { EmptyState } from './EmptyState';
import { Button } from '../Button/Button';

const meta = {
  title: 'Componentes/Gerais/EmptyState',
  component: EmptyState,
  args: { title: 'Nada salvo ainda', body: 'Posts, jogos e listas que você salvar vão aparecer aqui', icon: <IconBookmark size={24} stroke={2} /> },
  argTypes: { icon: { control: false }, action: { control: false } },
} satisfies Meta<typeof EmptyState>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Saved: Story = { name: 'Padrão' };
export const NoResults: Story = {
  name: 'Busca sem resultado',
  args: { title: 'Nada encontrado para “zeldaa”', body: 'Confira a grafia ou tente outro termo', icon: <IconSearch size={24} stroke={2} />, live: true },
};
export const Error: Story = {
  name: 'Erro com ação',
  args: { title: 'Não deu para carregar a atividade', body: 'Confira sua conexão e tente de novo', icon: undefined, action: <Button variant="glass" size="sm">Tentar de novo</Button> },
};
