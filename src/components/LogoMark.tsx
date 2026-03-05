import React from 'react';

type LogoMarkProps = {
  variant?: 'primary' | 'badge';
  tagline?: string;
  className?: string;
};

export function LogoMark({variant = 'primary', tagline, className = ''}: LogoMarkProps) {
  const base =
    'inline-flex items-center gap-3 rounded-full bg-white/5 border border-white/10 px-4 py-2 backdrop-blur drop-shadow-xl';
  const badge = variant === 'badge';

  return (
    <div className={`${badge ? base : 'flex items-center gap-3'} ${className}`}>
      <img
        src="/images/logo.png"
        alt="Preto & Branco Motel"
        className={badge ? 'h-10 w-auto object-contain' : 'h-12 w-auto object-contain drop-shadow-lg'}
        loading="lazy"
        referrerPolicy="no-referrer"
      />
      {tagline ? (
        <div className="leading-tight">
          <p className="uppercase tracking-[0.3em] text-[11px] text-white/70">Preto & Branco</p>
          <p className="text-[11px] text-white/60 tracking-[0.2em]">{tagline}</p>
        </div>
      ) : null}
    </div>
  );
}

export default LogoMark;
