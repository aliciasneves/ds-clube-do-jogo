import { useState } from 'react';
import { IconUsersGroup, IconUsersGroupFilled, IconSearch, IconSearchFilled, IconNotebook, IconNotebookFilled, IconUser, IconUserFilled, IconPencil, IconBook2, IconNote, IconPlaylistAdd, IconListCheck, IconHeart, IconHeartFilled, IconBookmark, IconBookmarkFilled, IconUpload } from './icons';
import type { MenuItem, MenuQuickAction } from './components/global/Menu/Menu';
import type { TabBarItem, CreateAction } from './components/global/TabBar/TabBar';
import type { Game } from './components/specific/DefaultGameCover/DefaultGameCover';

export const tabBarItems: TabBarItem[] = [
  { key: 'club', label: 'Clube', href: '#clube', icon: <IconUsersGroup size={22} />, activeIcon: <IconUsersGroupFilled size={22} /> },
  { key: 'explore', label: 'Explorar', href: '#explorar', icon: <IconSearch size={22} />, activeIcon: <IconSearchFilled size={22} /> },
  { key: 'diary', label: 'Diário', href: '#diario', icon: <IconNotebook size={22} />, activeIcon: <IconNotebookFilled size={22} /> },
  { key: 'profile', label: 'Perfil', href: '#perfil', icon: <IconUser size={22} />, activeIcon: <IconUserFilled size={22} /> },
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

/** Ações do menu de um jogo no Explorar. */
const menuIcons = { diary: <IconNotebook size={20} />, list: <IconPlaylistAdd size={20} />, vote: <IconListCheck size={20} /> };
export const gameMenuActions = (onSelect: (key: string) => void = () => {}): MenuItem[] => [
  { key: 'diary', label: 'Adicionar ao diário', icon: menuIcons.diary, onSelect: () => onSelect('diary') },
  { key: 'list', label: 'Adicionar a uma lista', icon: menuIcons.list, onSelect: () => onSelect('list') },
  { key: 'vote', label: 'Indicar para a votação', icon: menuIcons.vote, onSelect: () => onSelect('vote') },
];

/* Ícones criados uma vez, fora do render: o gerador de código do Storybook percorre as props. */
const quickIcons = {
  heart: <IconHeart size={20} />,
  heartOn: <IconHeartFilled size={20} />,
  bookmark: <IconBookmark size={20} />,
  bookmarkOn: <IconBookmarkFilled size={20} />,
  share: <IconUpload size={20} />,
};

/** Favoritar, salvar e compartilhar, com estado de liga/desliga. */
export function useGameQuickActions(onShare: () => void = () => {}): MenuQuickAction[] {
  const [fav, setFav] = useState(false);
  const [saved, setSaved] = useState(false);
  return [
    { key: 'fav', label: 'Favoritar', icon: quickIcons.heart, activeIcon: quickIcons.heartOn, pressed: fav, tone: 'danger', onSelect: () => setFav((v) => !v) },
    { key: 'save', label: 'Salvar', icon: quickIcons.bookmark, activeIcon: quickIcons.bookmarkOn, pressed: saved, onSelect: () => setSaved((v) => !v) },
    { key: 'share', label: 'Compartilhar', icon: quickIcons.share, onSelect: onShare },
  ];
}
