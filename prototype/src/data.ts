/**
 * Dados de exemplo do protótipo. Mesmo conteúdo do protótipo anterior:
 * clubes, publicações, estante, catálogo, listas, pessoas e a votação do jogo de dezembro.
 */
import type { ClubGame, GameStatus, Vote, Voter } from '@clube-do-jogo/design-system';
/* Imagens servidas pela pasta pública do design system. */
const clubCover1 = 'images/club-cover-1.png';
const clubCover3 = 'images/club-cover-3.png';

export const covers = {
  gta: 'images/game-cover-gta6.jpg',
  witcher: 'images/game-cover-witcher3.jpg',
  rdr: 'images/game-cover-rdr.jpg',
  pathfinder: 'images/game-cover-pathfinder.jpg',
  disco: 'images/game-cover-1.png',
};

/**
 * Tons fixos de algumas capas, como no app: GTA VI é roxo e The Witcher 3, vermelho.
 * O cálculo automático pela imagem erra nessas duas. As outras capas usam o tom calculado.
 */
const fixedHue: Record<string, number> = { [covers.gta]: 265, [covers.witcher]: 356 };
const hueOf = (cover?: string) => (cover ? fixedHue[cover] : undefined);

/* ---------- Pessoas ---------- */

export interface Person {
  name: string;
  initials: string;
  hue: number;
}

const person = (name: string, initials: string, hue: number): Person => ({ name, initials, hue });

export const people = {
  me: person('Você', 'EU', 265),
  ana: person('Ana Ribeiro', 'AR', 200),
  bruno: person('Bruno', 'BR', 320),
  alice: person('Alice', 'AL', 280),
  carla: person('Carla Mendes', 'CM', 40),
  lu: person('Lu', 'LU', 290),
  joao: person('João Pedro', 'JP', 170),
  vanessa: person('Vanessa Lima', 'VL', 300),
  kaio: person('Kaio', 'KA', 190),
};

/* ---------- Clubes ---------- */

export interface MemberStatus {
  status: GameStatus;
  rating?: number;
}

export interface Member extends Person, MemberStatus {
  admin?: boolean;
  me?: boolean;
}

export interface ShelfItem {
  game: ClubGame;
  period: string;
  rating: number;
  finished: number;
  members: number;
}

export interface Club {
  id: string;
  name: string;
  /** Foto do clube. Sem ela, o topo usa o fundo de clube sem capa. */
  cover?: string;
  isAdmin: boolean;
  postCount: number;
  unreadChats: number;
  unreadNotifications: number;
  /** Novidades no clube desde a última visita, mostradas na lista de clubes. */
  activities: number;
  current?: {
    game: ClubGame;
    period: string;
    daysLeft: number;
    progress: Record<GameStatus, number>;
    status: GameStatus;
  };
  members: Member[];
  shelf: ShelfItem[];
}

const m = (name: string, initials: string, hue: number, status: GameStatus, extra: Partial<Member> = {}): Member => ({
  name, initials, hue, status, ...extra,
});

const shelf = (
  title: string, year: number, period: string, rating: number, finished: number, members: number, cover?: string,
): ShelfItem => ({ game: { title, year, cover, hue: hueOf(cover) }, period, rating, finished, members });

export const clubs: Club[] = [
  {
    id: 'c1',
    name: 'Noir & Neon',
    cover: clubCover1,
    isAdmin: true,
    postCount: 486,
    unreadChats: 5,
    unreadNotifications: 3,
    activities: 1,
    current: {
      game: { title: 'Grand Theft Auto VI', year: 2026, cover: covers.gta, hue: hueOf(covers.gta), genres: ['Ação', 'Mundo aberto', 'Aventura'] },
      period: 'Nov/2026',
      daysLeft: 6,
      progress: { playing: 9, stopped: 1, abandoned: 1, finished: 4 },
      status: 'playing',
    },
    members: [
      m('Você', 'EU', 265, 'playing', { admin: true, me: true }),
      m('Lu Andrade', 'LA', 290, 'finished', { admin: true, rating: 4.5 }),
      m('Alice Costa', 'AC', 280, 'playing'),
      m('Ana Ribeiro', 'AR', 200, 'finished', { rating: 5 }),
      m('Bruno Lima', 'BL', 320, 'playing'),
      m('Carla Mendes', 'CM', 40, 'finished', { rating: 4 }),
      m('Débora Sales', 'DS', 340, 'playing'),
      m('Gustavo Reis', 'GR', 150, 'playing'),
      m('Helena Duarte', 'HD', 260, 'playing'),
      m('Isabela Rocha', 'IR', 10, 'stopped'),
      m('João Pedro', 'JP', 170, 'playing'),
      m('Marina Alves', 'MA', 30, 'abandoned'),
      m('Nicolas Prado', 'NP', 220, 'playing'),
      m('Rafael Moura', 'RM', 60, 'playing'),
      m('Tiago Nunes', 'TN', 130, 'finished', { rating: 3.5 }),
    ],
    shelf: [
      shelf('Grand Theft Auto VI', 2026, 'Novembro 2026', 4.5, 4, 15, covers.gta),
      shelf('The Witcher 3: Wild Hunt', 2015, 'Outubro 2026', 4.5, 10, 15, covers.witcher),
      shelf('Citizen Sleeper', 2022, 'Setembro 2026', 4, 12, 14),
      shelf('Red Dead Redemption', 2010, 'Agosto 2026', 4.5, 9, 14, covers.rdr),
      shelf('Return of the Obra Dinn', 2018, 'Julho 2026', 5, 11, 13),
      shelf('Pathfinder 2e', 2019, 'Junho 2026', 4, 7, 12, covers.pathfinder),
      shelf('Outer Wilds', 2019, 'Maio 2026', 5, 12, 12),
      shelf('Hades', 2020, 'Abril 2026', 4, 10, 12),
    ],
  },
  {
    id: 'c2',
    name: 'Clube das Quintas',
    isAdmin: false,
    postCount: 212,
    unreadChats: 2,
    unreadNotifications: 0,
    activities: 1,
    current: {
      game: { title: 'The Witcher 3: Wild Hunt', year: 2015, cover: covers.witcher, hue: hueOf(covers.witcher), genres: ['RPG', 'Ação', 'Mundo aberto'] },
      period: 'Nov/2026',
      daysLeft: 6,
      progress: { playing: 6, stopped: 0, abandoned: 0, finished: 2 },
      status: 'playing',
    },
    members: [
      m('Você', 'EU', 265, 'playing', { me: true }),
      m('João Pedro', 'JP', 170, 'finished', { admin: true, rating: 5 }),
      m('Lu', 'LU', 290, 'finished', { rating: 4.5 }),
      m('Marina Alves', 'MA', 30, 'playing'),
      m('Nicolas Prado', 'NP', 220, 'playing'),
      m('Ana Ribeiro', 'AR', 200, 'playing'),
      m('Carla Mendes', 'CM', 40, 'playing'),
      m('Vanessa Lima', 'VL', 300, 'playing'),
    ],
    shelf: [
      shelf('The Witcher 3: Wild Hunt', 2015, 'Dezembro 2026', 4.5, 2, 8, covers.witcher),
      shelf('Pentiment', 2022, 'Novembro 2026', 4, 6, 8),
      shelf('Red Dead Redemption', 2010, 'Outubro 2026', 4.5, 5, 8, covers.rdr),
      shelf('Planescape: Torment', 1999, 'Setembro 2026', 5, 4, 7),
      shelf('Celeste', 2018, 'Agosto 2026', 4, 7, 7),
    ],
  },
  {
    id: 'c3',
    name: 'Indies de Domingo',
    cover: clubCover3,
    isAdmin: true,
    postCount: 57,
    unreadChats: 0,
    unreadNotifications: 1,
    activities: 1,
    members: [
      m('Você', 'EU', 265, 'finished', { admin: true, me: true, rating: 4.5 }),
      m('Vanessa Lima', 'VL', 300, 'finished', { rating: 4 }),
      m('Rafael Moura', 'RM', 60, 'finished', { rating: 4.5 }),
      m('Tiago Nunes', 'TN', 130, 'stopped'),
      m('Alice Costa', 'AC', 280, 'finished', { rating: 5 }),
      m('Kaio', 'KA', 190, 'playing'),
    ],
    shelf: [
      shelf('Hollow Knight', 2017, 'Novembro 2026', 4.5, 3, 6),
      shelf('Into the Breach', 2018, 'Outubro 2026', 4, 4, 5),
    ],
  },
  {
    id: 'c4',
    name: 'RPG Lento',
    isAdmin: false,
    postCount: 23,
    unreadChats: 0,
    unreadNotifications: 0,
    activities: 0,
    members: [
      m('Você', 'EU', 265, 'playing', { me: true }),
      m('Gabriel Assis', 'GA', 40, 'finished', { admin: true, rating: 4.5 }),
      m('Helena Duarte', 'HD', 260, 'playing'),
      m('Isabela Rocha', 'IR', 300, 'finished', { rating: 4 }),
    ],
    shelf: [shelf('Pathfinder 2e', 2019, 'Novembro 2026', 4.5, 3, 4, covers.pathfinder)],
  },
];

/* ---------- Publicações ---------- */

export interface PostGame {
  title: string;
  year: number;
  cover?: string;
}

export interface Post {
  id: string;
  author: Person;
  club?: string;
  time: string;
  text?: string;
  images?: string[];
  game?: PostGame;
  /** Resenha: status no jogo, plataforma, nota e citação. */
  review?: { status: string; quote?: string; rating?: number };
  likes: number;
  comments: number;
}

const g = {
  disco: { title: 'Disco Elysium', year: 2019, cover: covers.disco },
  sleeper: { title: 'Citizen Sleeper', year: 2022 },
  outer: { title: 'Outer Wilds', year: 2019 },
  planescape: { title: 'Planescape: Torment', year: 1999 },
  obra: { title: 'Return of the Obra Dinn', year: 2018 },
};

export const posts: Post[] = [
  { id: 'p1', author: people.ana, club: 'Clube das Quintas', time: '10:15', text: 'Cheguei no tribunal e preciso que o clube inteiro chegue logo aqui. Quem já passou dessa parte, sem spoiler na quinta!', game: g.disco, likes: 15, comments: 6 },
  { id: 'p2', author: people.bruno, club: 'Noir & Neon', time: '14:40', text: 'Achei um bug no corredor da estação: o personagem atravessa a parede se você correr encostado nela', images: [clubCover1], game: g.sleeper, likes: 18, comments: 4 },
  { id: 'p3', author: people.lu, club: 'Clube das Quintas', time: '09:40', game: g.disco, review: { status: 'Finalizado · PC', quote: 'Terminei e já quero começar de novo com outro detetive.', rating: 5 }, likes: 12, comments: 3 },
  { id: 'p4', author: people.ana, time: 'ontem', text: 'Duas paisagens que me fizeram parar de jogar só para olhar', images: [clubCover3, clubCover1], likes: 64, comments: 9 },
  { id: 'p5', author: people.alice, club: 'Noir & Neon', time: 'ontem', text: 'Primeiro dia em Revachol e já discuti política com a minha gravata. Alguém mais seguiu o caminho do detetive comunista?', game: g.disco, likes: 22, comments: 14 },
  { id: 'p6', author: people.lu, club: 'Clube das Quintas', time: '3 dez', game: g.disco, review: { status: 'Jogando' }, likes: 31, comments: 2 },
  { id: 'p7', author: people.alice, club: 'Noir & Neon', time: '21 nov', game: g.disco, review: { status: 'Jogando', quote: 'A escrita é absurda. Cada diálogo vale o tempo, mesmo os que dão errado.' }, likes: 40, comments: 6 },
  { id: 'p8', author: people.carla, time: '14 nov', game: g.planescape, review: { status: 'Finalizado', quote: 'Nunca um jogo me fez pensar tanto numa única pergunta.', rating: 5 }, likes: 1400, comments: 28 },
  { id: 'p9', author: people.carla, time: '12 nov', text: 'Alguém mais travou no cálculo do relógio de bolso? Já são duas noites nisso', game: g.obra, likes: 7, comments: 11 },
  { id: 'p10', author: people.ana, time: '9 nov', game: g.obra, review: { status: 'Finalizado', quote: 'Façam anotações em papel. É outro jogo assim.', rating: 4.5 }, likes: 86, comments: 7 },
  { id: 'p11', author: people.bruno, club: 'Noir & Neon', time: '2 nov', text: 'Começando hoje. Alguma dica pra quem nunca jogou?', game: g.disco, likes: 9, comments: 21 },
  { id: 'p12', author: people.bruno, club: 'Noir & Neon', time: '28 out', game: g.outer, review: { status: 'Finalizado · PC', rating: 5 }, likes: 5, comments: 0 },
  { id: 'p13', author: people.carla, club: 'Noir & Neon', time: '19 set', text: 'Fechamos Citizen Sleeper. Deixo aqui o print da estação pra quem quiser relembrar o final', images: [clubCover3], game: g.sleeper, likes: 33, comments: 5 },
];

/* ---------- Atividades ---------- */

export const meeting = {
  month: 'dez',
  day: 13,
  title: 'Debate final de Disco Elysium',
  place: 'Online',
  when: 'sáb, 20h',
};

/* ---------- Votação do jogo de dezembro ---------- */

export interface Candidate {
  id: string;
  game: ClubGame & { platforms: string[] };
  /** Quem sugeriu. */
  by: string;
  /** Votos dos outros membros, sem contar o seu. */
  counts: Record<Vote, number>;
  voters: Voter[];
}

const v = (name: string, initials: string, hue: number, vote: Vote): Voter => ({ name, initials, hue, vote });
const pool = [
  v('Lu Andrade', 'LA', 290, 'yes'), v('Alice Costa', 'AC', 280, 'yes'), v('Ana Ribeiro', 'AR', 200, 'maybe'),
  v('Bruno Lima', 'BL', 320, 'yes'), v('Carla Mendes', 'CM', 40, 'no'), v('Débora Sales', 'DS', 340, 'maybe'),
];
/** Distribui os 6 votantes entre os jogos de um jeito estável. */
const votersFor = (yes: number, maybe: number, no: number): Voter[] => [
  ...pool.filter((p) => p.vote === 'yes').slice(0, yes),
  ...pool.filter((p) => p.vote === 'maybe').slice(0, maybe),
  ...pool.filter((p) => p.vote === 'no').slice(0, no),
];
const cand = (
  id: string, title: string, year: number, by: string, genres: string[], platforms: string[], counts: [number, number, number], cover?: string,
): Candidate => ({
  id,
  game: { title, year, cover, hue: hueOf(cover), genres, platforms },
  by,
  counts: { no: counts[0], maybe: counts[1], yes: counts[2] },
  voters: votersFor(Math.min(counts[2], 3), Math.min(counts[1], 2), Math.min(counts[0], 1)),
});

export const poll = {
  title: 'Jogo de dezembro',
  endsInDays: 2,
  voted: 6,
  members: 15,
  candidates: [
    cand('s10', 'The Witcher 3: Wild Hunt', 2015, 'Débora', ['RPG', 'Ação', 'Mundo aberto'], ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'], [0, 1, 2], covers.witcher),
    cand('s11', 'Red Dead Redemption', 2010, 'Gustavo', ['Ação', 'Aventura', 'Mundo aberto'], ['PlayStation', 'Xbox', 'Nintendo Switch', 'PC'], [1, 1, 1], covers.rdr),
    cand('s12', 'Pathfinder 2e', 2019, 'Helena', ['RPG', 'Fantasia', 'Mesa'], ['Mesa'], [1, 2, 0], covers.pathfinder),
    cand('s1', 'Pentiment', 2022, 'Lu', ['Aventura', 'Narrativo'], ['PC', 'Xbox', 'PlayStation'], [0, 1, 4]),
    cand('s2', 'Citizen Sleeper', 2022, 'Carla', ['RPG', 'Ficção científica'], ['PC', 'Nintendo Switch', 'Xbox'], [1, 0, 3]),
    cand('s3', 'Return of the Obra Dinn', 2018, 'Ana', ['Mistério', 'Quebra-cabeça'], ['PC', 'Nintendo Switch', 'PlayStation'], [0, 2, 2]),
    cand('s4', 'Outer Wilds', 2019, 'Bruno', ['Exploração', 'Mistério'], ['PC', 'PlayStation', 'Xbox'], [1, 1, 2]),
    cand('s5', 'Kentucky Route Zero', 2020, 'Alice', ['Aventura', 'Narrativo'], ['PC', 'Nintendo Switch'], [2, 1, 1]),
    cand('s6', 'Norco', 2022, 'João', ['Aventura', 'Point and click'], ['PC', 'Nintendo Switch'], [1, 2, 0]),
  ] satisfies Candidate[],
};

/** Quantos “Jogaria” cada pessoa pode dar: 1 até 5 jogos, 2 até 10, 3 acima disso. */
export const yesLimit = (n: number) => (n <= 5 ? 1 : n <= 10 ? 2 : 3);

/* ---------- Explorar ---------- */

export interface CatalogGame {
  title: string;
  year: number;
  cover?: string;
  isNew?: boolean;
  platforms: string[];
  genres: string[];
}

const cg = (title: string, year: number, platforms: string[], genres: string[], extra: Partial<CatalogGame> = {}): CatalogGame => ({
  title, year, platforms, genres, ...extra,
});

export const catalog: CatalogGame[] = [
  cg('Lanterna Submersa', 2026, ['pc', 'ps', 'xbox'], ['action'], { isNew: true }),
  cg('Rota 77', 2026, ['pc', 'switch'], ['indie'], { isNew: true }),
  cg('Maré Alta', 2026, ['pc', 'ps', 'mobile'], ['indie', 'strategy'], { isNew: true }),
  cg('Vale das Cinzas', 2025, ['pc', 'xbox'], ['rpg']),
  cg('Disco Elysium', 2019, ['pc', 'ps', 'xbox', 'switch'], ['rpg', 'indie'], { cover: covers.disco }),
  cg('Baldur’s Gate 3', 2023, ['pc', 'ps', 'xbox'], ['rpg', 'strategy']),
  cg('Pentiment', 2022, ['pc', 'ps', 'xbox', 'switch'], ['indie']),
  cg('Citizen Sleeper', 2022, ['pc', 'ps', 'xbox', 'switch'], ['rpg', 'indie']),
  cg('Hades', 2020, ['pc', 'ps', 'xbox', 'switch'], ['action', 'indie']),
  cg('Outer Wilds', 2019, ['pc', 'ps', 'xbox', 'switch'], ['indie']),
  cg('Return of the Obra Dinn', 2018, ['pc', 'ps', 'xbox', 'switch'], ['indie']),
  cg('Celeste', 2018, ['pc', 'ps', 'xbox', 'switch'], ['indie', 'action']),
  cg('Into the Breach', 2018, ['pc', 'switch', 'mobile'], ['strategy', 'indie']),
  cg('Hollow Knight', 2017, ['pc', 'ps', 'xbox', 'switch'], ['action', 'indie']),
  cg('Stardew Valley', 2016, ['pc', 'ps', 'xbox', 'switch', 'mobile'], ['indie']),
  cg('Planescape: Torment', 1999, ['pc'], ['rpg']),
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
  { value: 'older', label: 'Antes de 2025' },
];

export interface GameList {
  id: string;
  title: string;
  description: string;
  games: number;
  author: Person;
  authorMeta: string;
  /** Lista de amigos ou de alguém dos seus clubes. */
  source: 'friends' | 'clubs';
  likes: number;
  updated: number;
}

export const lists: GameList[] = [
  { id: 'l1', title: 'Lançamentos de 2026 no radar', description: 'O que o clube quer jogar assim que sair', games: 7, author: people.ana, authorMeta: '2 clubes', source: 'friends', likes: 48, updated: 4 },
  { id: 'l2', title: 'Indies para um fim de semana', description: 'Jogos curtos que cabem em dois dias e ainda rendem conversa no clube', games: 14, author: people.carla, authorMeta: '1 clube', source: 'clubs', likes: 120, updated: 2 },
  { id: 'l3', title: 'RPGs com texto que vale ler', description: 'Para quem gosta de diálogo bem escrito e escolhas que pesam', games: 5, author: people.lu, authorMeta: '3 clubes', source: 'friends', likes: 36, updated: 1 },
  { id: 'l4', title: 'Para jogar de luz apagada', description: 'Mistério, silêncio e um pouco de medo', games: 3, author: people.bruno, authorMeta: '1 clube', source: 'clubs', likes: 22, updated: 3 },
];

export const suggestedPeople = [
  { ...people.carla, meta: 'Noir & Neon', following: true },
  { ...people.lu, meta: '3 clubes', following: true },
  { ...people.ana, meta: '2 clubes', following: true },
  { ...people.bruno, meta: 'Noir & Neon', following: false },
  { ...people.alice, meta: '2 clubes', following: false },
  { ...people.joao, meta: 'Clube das Quintas', following: false },
  { ...people.vanessa, meta: '4 clubes', following: false },
  { ...people.kaio, meta: 'Ainda sem clube', following: false },
];
