/**
 * Ícones do Clube do Jogo.
 *
 * Mesma geometria do app: os desenhos do Tabler redesenhados como formas preenchidas,
 * com pontas e cantos arredondados. Eles ficam nítidos em qualquer tamanho e não dependem
 * de espessura de traço. Ícones sem versão própria vêm do Tabler, em traço.
 *
 * Use sempre este módulo, nunca `@tabler/icons-react` direto.
 */
import { forwardRef, type ComponentType, type SVGAttributes } from 'react';
import * as Tabler from '@tabler/icons-react';
import paths from './paths.json';

export interface IconProps extends Omit<SVGAttributes<SVGSVGElement>, 'stroke'> {
  /** Lado do ícone em px. */
  size?: number | string;
  /** Mantido por compatibilidade com o Tabler. Os ícones preenchidos ignoram. */
  stroke?: number | string;
  title?: string;
}

/** Todo ícone do sistema tem esta forma, preenchido ou em traço. */
export type IconComponent = ComponentType<IconProps>;

const table = paths as unknown as Record<string, [string, 1?][]>;
const kebab = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

function make(name: string): IconComponent {
  const shapes = table[name];
  const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
    { size = 24, color = 'currentColor', stroke: _stroke, title, className = '', children, ...rest },
    ref,
  ) {
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={color}
        className={`cj-icon cj-icon--${kebab(name)} ${className}`.trim()}
        aria-hidden={title ? undefined : true}
        role={title ? 'img' : undefined}
        {...rest}
      >
        {title && <title>{title}</title>}
        {shapes.map(([d, nonzero], i) => (
          <path key={i} d={d} fillRule={nonzero ? 'nonzero' : 'evenodd'} clipRule={nonzero ? 'nonzero' : 'evenodd'} />
        ))}
        {children}
      </svg>
    );
  });
  Icon.displayName = `Icon${name}`;
  return Icon as IconComponent;
}

/** Nomes com versão preenchida própria. */
export const iconNames = Object.keys(table);

export const IconAlertCircle = make('AlertCircle');
export const IconArrowDown = make('ArrowDown');
export const IconArrowLeft = make('ArrowLeft');
export const IconArrowRight = make('ArrowRight');
export const IconArticle = make('Article');
export const IconArticleFilled = make('ArticleFilled');
export const IconBell = make('Bell');
export const IconBolt = make('Bolt');
export const IconBookmark = make('Bookmark');
export const IconBookmarkFilled = make('BookmarkFilled');
export const IconBooks = make('Books');
export const IconBooksFilled = make('BooksFilled');
export const IconCalendar = make('Calendar');
export const IconCalendarEvent = make('CalendarEvent');
export const IconCalendarQuestion = make('CalendarQuestion');
export const IconCamera = make('Camera');
export const IconCards = make('Cards');
export const IconCheck = make('Check');
export const IconCheckFilled = make('CheckFilled');
export const IconChecks = make('Checks');
export const IconChevronDown = make('ChevronDown');
export const IconChevronLeft = make('ChevronLeft');
export const IconChevronRight = make('ChevronRight');
export const IconCircleCheck = make('CircleCheck');
export const IconCirclePlus = make('CirclePlus');
export const IconClock = make('Clock');
export const IconCompass = make('Compass');
export const IconCopy = make('Copy');
export const IconDeviceDesktopX = make('DeviceDesktopX');
export const IconDeviceGamepad2 = make('DeviceGamepad2');
export const IconDeviceGamepad2Filled = make('DeviceGamepad2Filled');
export const IconDots = make('Dots');
export const IconForms = make('Forms');
export const IconHeart = make('Heart');
export const IconHeartFilled = make('HeartFilled');
export const IconHourglass = make('Hourglass');
export const IconKey = make('Key');
export const IconLayoutGrid = make('LayoutGrid');
export const IconLayoutList = make('LayoutList');
export const IconListCheck = make('ListCheck');
export const IconListCheckFilled = make('ListCheckFilled');
export const IconListDetails = make('ListDetails');
export const IconListDetailsFilled = make('ListDetailsFilled');
export const IconLock = make('Lock');
export const IconMapPin = make('MapPin');
export const IconMessageCircle = make('MessageCircle');
export const IconMinus = make('Minus');
export const IconNotebook = make('Notebook');
export const IconNotebookFilled = make('NotebookFilled');
export const IconPencil = make('Pencil');
export const IconPhoto = make('Photo');
export const IconPhotoPlus = make('PhotoPlus');
export const IconPin = make('Pin');
export const IconPlayerPause = make('PlayerPause');
export const IconPlayerPauseFilled = make('PlayerPauseFilled');
export const IconPlayerPlay = make('PlayerPlay');
export const IconPlayerPlayFilled = make('PlayerPlayFilled');
export const IconPlayerStop = make('PlayerStop');
export const IconPlayerStopFilled = make('PlayerStopFilled');
export const IconPlaylistAdd = make('PlaylistAdd');
export const IconPlus = make('Plus');
export const IconQuestionMark = make('QuestionMark');
export const IconRefresh = make('Refresh');
export const IconRestore = make('Restore');
export const IconSearch = make('Search');
export const IconSearchFilled = make('SearchFilled');
export const IconSelector = make('Selector');
export const IconSend = make('Send');
export const IconSettings = make('Settings');
export const IconShare = make('Share');
export const IconShield = make('Shield');
export const IconShieldOff = make('ShieldOff');
export const IconStar = make('Star');
export const IconStarFilled = make('StarFilled');
export const IconStarHalfFilled = make('StarHalfFilled');
export const IconTag = make('Tag');
export const IconUpload = make('Upload');
export const IconUser = make('User');
export const IconUserCircle = make('UserCircle');
export const IconUserFilled = make('UserFilled');
export const IconUserMinus = make('UserMinus');
export const IconUserPlus = make('UserPlus');
export const IconUsers = make('Users');
export const IconUsersFilled = make('UsersFilled');
export const IconUsersGroup = make('UsersGroup');
export const IconUsersGroupFilled = make('UsersGroupFilled');
export const IconUsersPlus = make('UsersPlus');
export const IconVideo = make('Video');
export const IconWorld = make('World');
export const IconX = make('X');

/* Sem versão própria: seguem em traço, do Tabler. */
const stroked = (I: unknown) => I as IconComponent;
export const IconBook2 = stroked(Tabler.IconBook2);
export const IconCheckbox = stroked(Tabler.IconCheckbox);
export const IconChecklist = stroked(Tabler.IconChecklist);
export const IconCrown = stroked(Tabler.IconCrown);
export const IconFlag = stroked(Tabler.IconFlag);
export const IconNote = stroked(Tabler.IconNote);
export const IconTrash = stroked(Tabler.IconTrash);
