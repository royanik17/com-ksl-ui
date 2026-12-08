import { TOURNAMENT_INFO } from '../data/tournamentData';

export default function SocialLinks({ variant = 'light', className = '' }) {
  const linkClass =
    variant === 'on-red'
      ? 'w-9 h-9 rounded-lg bg-white/15 border border-white/35 flex items-center justify-center text-white hover:bg-white hover:text-[#DC0808] transition'
      : 'w-9 h-9 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center text-[#DC0808] hover:bg-[#DC0808] hover:text-white transition';

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <a
        href={TOURNAMENT_INFO.social.facebook}
        target="_blank"
        rel="noreferrer"
        aria-label="Facebook"
        className={linkClass}
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      </a>
      <a
        href={TOURNAMENT_INFO.social.instagram}
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
        className={linkClass}
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      </a>
      <a
        href={TOURNAMENT_INFO.social.youtube}
        target="_blank"
        rel="noreferrer"
        aria-label="YouTube"
        className={linkClass}
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
          <path d="m10 15 5-3-5-3v6Z" />
        </svg>
      </a>
    </div>
  );
}
