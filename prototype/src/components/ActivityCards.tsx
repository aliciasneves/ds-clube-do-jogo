import { useState } from 'react';
import { motion } from 'motion/react';
import { Badge, Button, ChoiceGroup, pressable } from '@clube-do-jogo/design-system';
import {
  IconBolt, IconCalendar, IconCards, IconCheck, IconChevronRight, IconClock, IconQuestionMark, IconUsers, IconVideo, IconX,
} from '@clube-do-jogo/design-system/icons';
import { meeting } from '../data';

/** Título de seção com link opcional à direita (“Todos”). */
export function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <div className="section-head">
      <h2 className="section-head__title">{title}</h2>
      {action && (
        <button type="button" className="section-head__link" onClick={onAction}>
          {action}
          <IconChevronRight size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

const RSVP = [
  { value: 'yes', label: 'Vou', icon: <IconCheck size={20} /> },
  { value: 'maybe', label: 'Talvez', icon: <IconQuestionMark size={20} /> },
  { value: 'no', label: 'Não vou', icon: <IconX size={20} /> },
];

/** Próximo encontro do clube, com a sua presença. */
export function MeetingCard() {
  const [rsvp, setRsvp] = useState<string | null>(null);
  return (
    <article className="meeting-card" aria-label={`Encontro: ${meeting.title}`}>
      <div className="meeting-card__row">
        <p className="meeting-card__date">
          <span className="meeting-card__month">{meeting.month}</span>
          <span className="meeting-card__day">{meeting.day}</span>
        </p>
        <div className="meeting-card__info">
          <h3 className="meeting-card__title">{meeting.title}</h3>
          <p className="meeting-card__meta"><IconVideo size={16} aria-hidden="true" />{meeting.place}</p>
          <p className="meeting-card__meta"><IconClock size={16} aria-hidden="true" />{meeting.when}</p>
        </div>
      </div>
      <ChoiceGroup label="Você vai?" options={RSVP} value={rsvp} onChange={setRsvp} />
    </article>
  );
}

interface PollCardProps {
  title: string;
  endsInDays: number;
  voted: number;
  members: number;
  pending: boolean;
  onQuickVote: () => void;
  onOpenList: () => void;
}

/** Votação do jogo do mês: status, prazo, participação e os dois jeitos de votar. */
export function PollCard({ title, endsInDays, voted, members, pending, onQuickVote, onOpenList }: PollCardProps) {
  return (
    <article className="poll-card" aria-label={`Votação: ${title}`}>
      <motion.button {...pressable} type="button" className="poll-card__main" onClick={onOpenList}>
        <span className="poll-card__top">
          {pending ? <Badge tone="brand" label="Falta seu voto" /> : <Badge tone="success" label="Você votou" icon={<IconCheck size={14} />} />}
          <IconChevronRight size={20} aria-hidden="true" className="poll-card__chevron" />
        </span>
        <span className="poll-card__row">
          <span className="poll-card__tile" aria-hidden="true"><IconCards size={22} /></span>
          <span className="poll-card__text">
            <span className="poll-card__title">{title}</span>
            <span className="poll-card__meta">
              <span><IconClock size={14} aria-hidden="true" /> encerra em {endsInDays} dias</span>
              <span aria-hidden="true">·</span>
              <span><IconUsers size={14} aria-hidden="true" /> {voted}/{members} votaram</span>
            </span>
          </span>
        </span>
      </motion.button>
      <div className="poll-card__actions">
        <Button icon={<IconBolt size={20} />} fullWidth onClick={onQuickVote}>Votação rápida</Button>
        <Button variant="secondary" fullWidth onClick={onOpenList}>Ver lista completa</Button>
      </div>
    </article>
  );
}

/** Votação já respondida, em uma linha. */
export function PollRow({ title, endsInDays, voted, members, onOpen }: { title: string; endsInDays: number; voted: number; members: number; onOpen: () => void }) {
  return (
    <motion.button {...pressable} type="button" className="poll-card poll-card__main poll-card--row" onClick={onOpen}>
      <span className="poll-card__row">
        <span className="poll-card__tile" aria-hidden="true"><IconCalendar size={22} /></span>
        <span className="poll-card__text">
          <span className="poll-card__title">{title}</span>
          <span className="poll-card__meta">
            <span><IconClock size={14} aria-hidden="true" /> encerra em {endsInDays} dias</span>
            <span aria-hidden="true">·</span>
            <span><IconUsers size={14} aria-hidden="true" /> {voted}/{members} votaram</span>
          </span>
        </span>
        <IconChevronRight size={20} aria-hidden="true" className="poll-card__chevron" />
      </span>
    </motion.button>
  );
}
