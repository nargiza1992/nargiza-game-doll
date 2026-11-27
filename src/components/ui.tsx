import type { ButtonHTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { useT } from '../i18n';
import { play } from '../lib/sound';

export function IconButton({
  label,
  children,
  active,
  className = '',
  onClick,
  ...rest
}: { label: string; children: ReactNode; active?: boolean } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={active}
      onClick={(e) => {
        play('click');
        onClick?.(e);
      }}
      className={`grid size-11 shrink-0 place-items-center rounded-2xl text-ink transition hover:bg-chip active:scale-95 disabled:opacity-35 disabled:hover:bg-transparent ${
        active ? 'bg-chip text-accent' : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function PrimaryButton({ children, className = '', onClick, ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      onClick={(e) => {
        play('click');
        onClick?.(e);
      }}
      className={`min-h-12 rounded-full bg-gradient-to-r from-accent to-accent-2 px-7 py-3 text-lg font-extrabold text-white shadow-lg shadow-accent/30 transition hover:brightness-110 active:scale-95 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ children, className = '', onClick, ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      onClick={(e) => {
        play('click');
        onClick?.(e);
      }}
      className={`min-h-12 rounded-full border-2 border-line bg-card px-6 py-2.5 font-bold text-ink transition hover:border-accent active:scale-95 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

/** Arrow-key navigation for a grid of buttons. */
export function gridKeys(e: KeyboardEvent<HTMLElement>) {
  const keys = ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'];
  if (!keys.includes(e.key)) return;
  const grid = e.currentTarget;
  const buttons = Array.from(grid.querySelectorAll<HTMLButtonElement>(':scope > button'));
  const i = buttons.indexOf(document.activeElement as HTMLButtonElement);
  if (i < 0) return;
  const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length || 1;
  const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[e.key] ?? 0;
  const next = buttons[i + step];
  if (next) {
    e.preventDefault();
    next.focus();
  }
}

export function Swatches({ colors, value, onPick, label }: { colors: string[]; value?: string; onPick: (c: string) => void; label: string }) {
  const { t } = useT();
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label={label}>
      {colors.map((c) => (
        <button
          key={c}
          type="button"
          aria-label={`${label} ${c}`}
          aria-pressed={value?.toLowerCase() === c.toLowerCase()}
          onClick={() => {
            play('click');
            onPick(c);
          }}
          className={`size-9 rounded-full border-2 shadow-sm transition active:scale-90 ${
            value?.toLowerCase() === c.toLowerCase() ? 'scale-110 border-accent ring-2 ring-accent/40' : 'border-white/80 dark:border-white/20'
          }`}
          style={{ background: c }}
        />
      ))}
      <label className="relative grid size-9 cursor-pointer place-items-center rounded-full border-2 border-dashed border-muted text-lg" title={t('custom')}>
        <span aria-hidden="true">🎨</span>
        <input
          type="color"
          aria-label={t('custom')}
          value={value ?? '#ffffff'}
          onChange={(e) => onPick(e.target.value)}
          className="absolute inset-0 cursor-pointer opacity-0"
        />
      </label>
    </div>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h3 className="mb-2 mt-4 text-sm font-extrabold uppercase tracking-wide text-muted first:mt-0">{children}</h3>;
}

export function Tile({
  active,
  label,
  onClick,
  children,
  tall,
}: {
  active?: boolean;
  label: string;
  onClick: () => void;
  children: ReactNode;
  tall?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      title={label}
      onClick={onClick}
      className={`group relative flex w-full min-w-0 flex-col items-center rounded-2xl border-2 bg-card p-1.5 transition hover:-translate-y-0.5 hover:border-accent/60 active:scale-95 ${
        active ? 'border-accent bg-chip shadow-md shadow-accent/20' : 'border-line'
      }`}
    >
      <div className={`w-full min-w-0 overflow-hidden ${tall ? 'aspect-[3/4]' : 'aspect-square'}`}>{children}</div>
      <span className="mt-1 line-clamp-2 min-h-8 text-center text-[11px] font-bold leading-tight text-ink">{label}</span>
      {active && (
        <span className="absolute right-1 top-1 grid size-5 place-items-center rounded-full bg-accent text-[11px] text-white" aria-hidden="true">
          ✓
        </span>
      )}
    </button>
  );
}
