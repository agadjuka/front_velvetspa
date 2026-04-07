'use client';

/** Полоска под шапку чата без логотипа (брендинг только в левой колонке). */
export function ChatHeaderVelvetSpa() {
  return (
    <header
      className="px-4 sm:px-6 border-b border-white/5 shrink-0"
      style={{
        paddingTop: 'clamp(0.75rem, 2vh, 1.25rem)',
        paddingBottom: 'clamp(0.75rem, 2vh, 1.25rem)',
        minHeight: 'clamp(2.75rem, 6vh, 3.25rem)',
      }}
      aria-hidden
    />
  );
}
