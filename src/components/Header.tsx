import { CONTACT_INFO, IMAGES, ViewKey } from '../data/lavamaticData';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  currentView: ViewKey;
  onNavigate: (view: ViewKey) => void;
}

const NAV_ITEMS: { view: ViewKey; label: string; icon: string }[] = [
  { view: 'inicio', label: 'Inicio', icon: 'home' },
  { view: 'horarios', label: 'Horarios', icon: 'schedule' },
  { view: 'contactanos', label: 'Contáctanos', icon: 'mail' },
];

export function Header({ currentView, onNavigate }: HeaderProps) {
  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-surface border-b border-outline-variant shadow-sm">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-20 sm:h-24 flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center justify-start shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('inicio')}
            aria-label={`${CONTACT_INFO.brandName} — Ir a Inicio`}
            className="flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-md cursor-pointer"
          >
            <ResilientImage
              src={IMAGES.logo}
              alt="Lava Matic — Servicio de Lavandería"
              fallbackIcon="local_laundry_service"
              fallbackLabel="Lava Matic"
              className="h-10 sm:h-14 w-auto max-w-[8.5rem] sm:max-w-[15rem] rounded-md object-contain object-left shadow-sm"
            />
          </button>
        </div>

        <nav
          aria-label="Navegación principal"
          className="flex items-center justify-end gap-0.5 sm:gap-1 overflow-x-auto"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentView === item.view;
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => onNavigate(item.view)}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex items-center gap-1 sm:gap-1.5 rounded px-2 sm:px-3 py-2 font-label text-label-sm sm:text-label-md whitespace-nowrap transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                  active
                    ? 'bg-primary-container text-on-primary-container'
                    : 'text-on-surface hover:bg-surface-alt'
                }`}
              >
                <span
                  className="material-symbols-outlined text-title-md text-primary hidden sm:inline"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
