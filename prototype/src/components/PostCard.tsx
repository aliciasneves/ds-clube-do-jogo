import { useId, useState } from 'react';
import { motion } from 'motion/react';
import { Avatar, IconButton, Menu, pressable } from '@clube-do-jogo/design-system';
import {
  IconBookmark, IconDeviceGamepad2, IconDots, IconFlag, IconHeart, IconHeartFilled, IconMessageCircle, IconUpload,
} from '@clube-do-jogo/design-system/icons';
import type { Post, PostGame } from '../data';
import type { ShowToast } from './Toast';
import { Stars } from './Stars';

const compact = new Intl.NumberFormat('pt-BR', { notation: 'compact' });

/** Jogo citado numa publicação: capa pequena, título e ano. */
function GameChip({ game, children }: { game: PostGame; children?: React.ReactNode }) {
  return (
    <div className="post-game">
      <div className="post-game__row">
        <span className="post-game__cover" aria-hidden="true">
          {game.cover ? <img src={game.cover} alt="" loading="lazy" /> : <IconDeviceGamepad2 size={20} />}
        </span>
        <span className="post-game__text">
          <span className="post-game__title">{game.title}</span>
          <span className="post-game__year">{game.year}</span>
        </span>
      </div>
      {children}
    </div>
  );
}

/** Publicação no feed do clube e do Explorar. */
export function PostCard({ post, showClub, toast }: { post: Post; showClub?: boolean; toast: ShowToast }) {
  const id = useId();
  const [liked, setLiked] = useState(false);
  const likes = post.likes + (liked ? 1 : 0);
  const meta = showClub && post.club ? `${post.club} · ${post.time}` : post.time;
  const name = post.author.name;

  return (
    <article className="post" aria-labelledby={`${id}-name`}>
      <header className="post__head">
        <Avatar name={name} initials={post.author.initials} hue={post.author.hue} size={44} decorative />
        <div className="post__who">
          <p className="post__name" id={`${id}-name`}>{name}</p>
          <p className="post__meta">{meta}</p>
        </div>
        <Menu
          label={`Opções da publicação de ${name}`}
          align="end"
          width={220}
          sections={[{
            items: [
              { key: 'save', label: 'Salvar publicação', icon: <IconBookmark size={20} />, onSelect: () => toast('Publicação salva') },
              { key: 'report', label: 'Denunciar', icon: <IconFlag size={20} />, danger: true, onSelect: () => toast('Denúncia enviada para a moderação') },
            ],
          }]}
          trigger={(p) => <IconButton {...p} variant="plain" label="Mais opções" icon={<IconDots size={20} />} />}
        />
      </header>

      {post.text && <p className="post__text">{post.text}</p>}

      {post.images && (
        <div className={`post__media post__media--${post.images.length > 1 ? 'pair' : 'single'}`}>
          {post.images.map((src) => <img key={src} src={src} alt="" loading="lazy" />)}
        </div>
      )}

      {post.game && (
        <GameChip game={post.game}>
          {post.review && (
            <div className="post-review">
              <p className="post-review__status">
                {post.review.status}
                {post.review.rating != null && <Stars value={post.review.rating} size={14} />}
              </p>
              {post.review.quote && <blockquote className="post-review__quote">“{post.review.quote}”</blockquote>}
            </div>
          )}
        </GameChip>
      )}

      <footer className="post__actions">
        <motion.button
          {...pressable}
          type="button"
          className={`post__action${liked ? ' is-on' : ''}`}
          aria-pressed={liked}
          aria-label={`Curtir, ${likes} curtidas`}
          onClick={() => setLiked((v) => !v)}
        >
          {liked ? <IconHeartFilled size={20} aria-hidden="true" /> : <IconHeart size={20} aria-hidden="true" />}
          <span aria-hidden="true">{compact.format(likes)}</span>
        </motion.button>
        <motion.button {...pressable} type="button" className="post__action" aria-label={`Comentários, ${post.comments}`} onClick={() => toast('Comentários chegam na próxima versão')}>
          <IconMessageCircle size={20} aria-hidden="true" />
          <span aria-hidden="true">{compact.format(post.comments)}</span>
        </motion.button>
        <motion.button {...pressable} type="button" className="post__action" aria-label="Compartilhar" onClick={() => toast('Link copiado')}>
          <IconUpload size={20} aria-hidden="true" />
        </motion.button>
      </footer>
    </article>
  );
}
