import type { CSSProperties } from 'react';

interface CharacterAvatarProps {
  name: string;
  accentColor: string;
  size?: 'sm' | 'md' | 'lg';
}

/** Decorative monogram avatar; the character's name is always shown as text next to it. */
export function CharacterAvatar({ name, accentColor, size = 'md' }: CharacterAvatarProps) {
  const dimension = size === 'lg' ? 'h-20 w-20 text-3xl' : size === 'sm' ? 'h-8 w-8 text-sm' : 'h-12 w-12 text-lg';
  const style = { '--accent': accentColor } as CSSProperties;

  return (
    <span
      aria-hidden="true"
      style={style}
      className={`${dimension} inline-flex shrink-0 items-center justify-center rounded-full border border-(--accent)/50 bg-[radial-gradient(circle_at_30%_30%,var(--accent),transparent_70%)] font-black text-white shadow-[0_0_30px_-5px_var(--accent)]`}
    >
      {name.charAt(0)}
    </span>
  );
}
