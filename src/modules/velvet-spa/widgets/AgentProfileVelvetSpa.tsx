'use client';

import Link from 'next/link';
import { cardBaseStyles } from '@/lib/cardStyles';
import textLogo from '../assets/logos/velvet-text-logo.png';

export function VelvetSpaTextLogoLink({ compact }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="flex items-center cursor-pointer hover:opacity-90 transition-opacity w-fit shrink-0"
    >
      <img
        src={textLogo.src}
        alt="Velvet SPA"
        className="w-auto object-contain max-w-full"
        style={{
          height: compact
            ? 'clamp(1rem, 2.5vh, 1.35rem)'
            : 'clamp(1.5rem, 3.5vh, 2.25rem)',
        }}
      />
    </Link>
  );
}

export function AgentProfileVelvetSpa() {
  return (
    <div
      className={`${cardBaseStyles} overflow-hidden flex flex-col shadow-xl shrink-0 relative`}
      style={{
        paddingTop: 'clamp(0.875rem, 1.6vh, 1.35rem)',
        paddingBottom: 'clamp(0.75rem, 1.5vh, 1.25rem)',
        paddingLeft: 'clamp(0.75rem, 1.5vh, 1.25rem)',
        paddingRight: 'clamp(0.75rem, 1.5vh, 1.25rem)',
      }}
    >
      <VelvetSpaTextLogoLink />
    </div>
  );
}
