'use client';

interface SteamAnimationProps {
  className?: string;
}

export default function SteamAnimation({ className = '' }: SteamAnimationProps) {
  return (
    <div className={`steam-wrap ${className}`} aria-hidden="true">
      <div className="steam-wisp" />
      <div className="steam-wisp" />
      <div className="steam-wisp" />
    </div>
  );
}
