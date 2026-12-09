import { IconUsersGroup, IconSearch, IconNotebook, IconUser, IconPencil, IconBook2, IconNote } from '@tabler/icons-react';
import type { TabBarItem, CreateAction } from './components/TabBar/TabBar';
import type { Game } from './components/GameCard/GameCard';

export const tabBarItems: TabBarItem[] = [
  { key: 'club', label: 'Clube', href: '#clube', icon: <IconUsersGroup size={24} stroke={2} /> },
  { key: 'explore', label: 'Explorar', href: '#explorar', icon: <IconSearch size={24} stroke={2} /> },
  { key: 'diary', label: 'Diário', href: '#diario', icon: <IconNotebook size={24} stroke={2} /> },
  { key: 'profile', label: 'Perfil', href: '#perfil', icon: <IconUser size={24} stroke={2} /> },
];

export const createActions = (onSelect: (key: string) => void = () => {}): CreateAction[] => [
  { key: 'publish', title: 'Publicar', description: 'Compartilhe algo com a comunidade', icon: <IconPencil size={24} stroke={2} />, onSelect: () => onSelect('publish') },
  { key: 'review', title: 'Resenha', description: 'Avalie um jogo que você jogou', icon: <IconBook2 size={24} stroke={2} />, onSelect: () => onSelect('review') },
  { key: 'note', title: 'Anotação', description: 'Guarde uma ideia no seu diário', icon: <IconNote size={24} stroke={2} />, onSelect: () => onSelect('note') },
];

export const platformOptions = [
  { value: 'all', label: 'Todas' },
  { value: 'pc', label: 'PC' },
  { value: 'ps', label: 'PlayStation' },
  { value: 'xbox', label: 'Xbox' },
  { value: 'switch', label: 'Nintendo Switch' },
  { value: 'mobile', label: 'Mobile' },
];
export const genreOptions = [
  { value: 'all', label: 'Todos' },
  { value: 'rpg', label: 'RPG' },
  { value: 'action', label: 'Ação' },
  { value: 'indie', label: 'Indie' },
  { value: 'strategy', label: 'Estratégia' },
];
export const yearOptions = [
  { value: 'all', label: 'Todos' },
  { value: '2026', label: '2026' },
  { value: '2025', label: '2025' },
  { value: '2024', label: '2024' },
];

export const games: Game[] = [
  { title: 'Grand Theft Auto VI', year: 2026, cover: 'images/game-cover-gta6.jpg', isNew: true },
  { title: 'The Witcher 3: Wild Hunt', year: 2015, cover: 'images/game-cover-witcher3.jpg' },
  { title: 'Red Dead Redemption 2', year: 2018, cover: 'images/game-cover-rdr.jpg' },
  { title: 'Pathfinder: Wrath of the Righteous', year: 2021, cover: 'images/game-cover-pathfinder.jpg' },
  { title: 'Disco Elysium', year: 2019, cover: 'images/game-cover-1.png' },
  { title: 'Jogo sem capa', year: 2024 },
];
