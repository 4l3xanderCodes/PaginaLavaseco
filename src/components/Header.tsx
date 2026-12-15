import { useEffect, useRef, useState } from 'react';
import { CONTACT_INFO, IMAGES, ViewKey } from '../data/lavamaticData';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  currentView: ViewKey;
  onNavigate: (view: ViewKey) => void;
}

export function Header({ currentView, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleDocumentClick(event: MouseEvent) {
      if (
        menuOpen &&
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    }

    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleDocumentClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleSelectView = (view: ViewKey) => {
    onNavigate(view);
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-surface border-b border-outline-variant shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 sm:h-24 flex items-center justify-between gap-4">
        {/* Columna izquierda: logo alineado a la izquierda */}
        <div className="flex items-center justify-start">
          <button
            type="button"
            onClick={() => handleSelectView('inicio')}
            aria-label={`${CONTACT_INFO.brandName} — Ir a Inicio`}
            className="flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-md cursor-pointer"
          >
            <ResilientImage
              src={IMAGES.logo}
              alt="Lava Matic — Servicio de Lavandería"
              fallbackIcon="local_laundry_service"
              fallbackLabel="Lava Matic"
              className="h-14 sm:h-16 w-auto max-w-[11rem] sm:max-w-[13rem] rounded-md object-contain object-left shadow-sm bg-primary-container"
            />
          </button>
        </div>

        {/* Columna derecha: botón de menú desplegable */}
        <div ref={menuContainerRef} className="flex justify-end relative">
          <button
            ref={toggleBtnRef}
            id="menu-toggle-btn"
            type="button"
            aria-expanded={menuOpen}
            aria-haspopup="true"
            aria-controls="header-dropdown-menu"
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen((prev) => !prev);
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded border border-outline-variant bg-surface hover:bg-surface-alt text-on-surface font-label text-label-lg px-3 py-2 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span
              className="material-symbols-outlined text-title-md text-primary"
              aria-hidden="true"
            >
              menu
            </span>
            <span className="font-label text-label-lg">Menú</span>
            <span
              id="menu-chevron"
              className={`material-symbols-outlined text-title-md text-on-surface-variant transition-transform duration-state-change ${
                menuOpen ? 'rotate-180' : 'rotate-0'
              }`}
              aria-hidden="true"
            >
              expand_more
            </span>
          </button>

          {/* Menú desplegable */}
          <nav
            id="header-dropdown-menu"
            aria-label="Navegación principal"
            hidden={!menuOpen}
            className="absolute right-0 top-16 sm:top-20 w-48 rounded-md bg-surface border border-outline-variant shadow-lg py-1.5 z-50"
          >
            <button
              type="button"
              onClick={() => handleSelectView('inicio')}
              aria-current={currentView === 'inicio' ? 'page' : undefined}
              className={`w-full text-left px-4 py-2.5 flex items-center gap-2.5 font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                currentView === 'inicio'
                  ? 'bg-primary-container/60 text-on-primary-container hover:bg-primary-container'
                  : 'text-on-surface hover:bg-surface-alt'
              }`}
            >
              <span
                className="material-symbols-outlined text-title-md text-primary"
                aria-hidden="true"
              >
                home
              </span>
              <span>Inicio</span>
            </button>
            <button
              type="button"
              onClick={() => handleSelectView('contactanos')}
              aria-current={currentView === 'contactanos' ? 'page' : undefined}
              className={`w-full text-left px-4 py-2.5 flex items-center gap-2.5 font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                currentView === 'contactanos'
                  ? 'bg-primary-container/60 text-on-primary-container hover:bg-primary-container'
                  : 'text-on-surface hover:bg-surface-alt'
              }`}
            >
              <span
                className="material-symbols-outlined text-title-md text-primary"
                aria-hidden="true"
              >
                mail
              </span>
              <span>Contáctanos</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
