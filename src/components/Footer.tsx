import { CONTACT_INFO } from '../data/lavamaticData';

export function Footer() {
  return (
    <footer className="fixed bottom-0 inset-x-0 z-40 bg-surface border-t border-outline-variant shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-2.5 md:gap-4">
        {/* Alineado a la izquierda: Tres datos de contacto con iconos sutiles */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
          <a
            href={CONTACT_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-on-surface hover:text-primary font-label text-label-md transition-colors duration-state-change"
          >
            <span
              className="material-symbols-outlined text-title-md text-primary"
              aria-hidden="true"
            >
              location_on
            </span>
            <span>{CONTACT_INFO.addressShort}</span>
          </a>

          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="inline-flex items-center gap-1.5 text-on-surface hover:text-primary font-label text-label-md transition-colors duration-state-change"
          >
            <span
              className="material-symbols-outlined text-title-md text-primary"
              aria-hidden="true"
            >
              mail
            </span>
            <span>{CONTACT_INFO.email}</span>
          </a>

          <a
            href={CONTACT_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 text-on-surface hover:text-primary font-label text-label-md tabular-nums transition-colors duration-state-change"
          >
            <span
              className="material-symbols-outlined text-title-md text-primary"
              aria-hidden="true"
            >
              call
            </span>
            <span>{CONTACT_INFO.phoneDisplay}</span>
          </a>
        </div>

        {/* Alineado a la derecha: Ícono oficial de Facebook + Lavaseco Lavamatic */}
        <div className="flex items-center md:justify-end">
          <a
            href={CONTACT_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-on-surface hover:text-primary font-label text-label-md transition-colors duration-state-change"
          >
            <svg
              className="w-5 h-5 text-primary shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
            </svg>
            <span>{CONTACT_INFO.brandName}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
