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
      {/* Scroll horizontal solo si logo + menú no caben (móvil en vertical) */}
      <div className="max-w-6xl mx-auto overflow-x-auto overscroll-x-contain touch-pan-x [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="min-w-full w-max px-3 sm:px-6 h-20 sm:h-24 flex items-center justify-between gap-3 sm:gap-6">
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
                className="h-12 sm:h-20 w-auto max-w-[9rem] sm:max-w-[13rem] rounded-md object-contain object-left shadow-sm"
              />
            </button>
          </div>

          <nav
            aria-label="Navegación principal"
            className="flex items-center justify-end gap-1 sm:gap-2 shrink-0"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentView === item.view;
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => onNavigate(item.view)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center justify-center gap-1.5 rounded px-2.5 sm:px-4 py-2 font-label text-label-md sm:text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-primary-container text-on-primary-container border border-primary/25 font-semibold shadow-sm'
                      : 'bg-surface text-on-surface border border-outline-variant hover:bg-surface-alt hover:text-primary-hover'
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-title-md text-primary hidden md:inline-block"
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
      </div>
    </header>
  );
}
