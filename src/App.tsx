/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ContactanosView } from './components/ContactanosView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { InicioView } from './components/InicioView';
import { ResilientImage } from './components/ResilientImage';
import { IMAGES, ViewKey } from './data/lavamaticData';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewKey>('inicio');
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  useEffect(() => {
    document.title =
      currentView === 'contactanos'
        ? 'Lavaseco Lavamatic — Contáctanos'
        : 'Lavaseco Lavamatic — Inicio';
  }, [currentView]);

  const handleNavigate = (view: ViewKey) => {
    setCurrentView(view);
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <div className="relative min-h-screen">
      {/* Fondo fijo adaptado al tamaño de la pantalla con transparencia sutil */}
      <div
        className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-surface"
        aria-hidden="true"
      >
        <ResilientImage
          src={IMAGES.background}
          alt=""
          ariaHidden
          className="w-full h-full object-cover object-center opacity-25"
        />
      </div>

      {/* Barra superior fija: logo a la izquierda y menú a la derecha */}
      <Header currentView={currentView} onNavigate={handleNavigate} />

      {/* Contenedor principal con padding superior e inferior seguro para header y footer fijos */}
      <main className="min-h-screen pt-20 sm:pt-24 pb-48 md:pb-24">
        {gmpQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}
        {currentView === 'inicio' ? <InicioView /> : <ContactanosView />}
      </main>

      {/* Barra inferior fija: compacta y legible */}
      <Footer />
    </div>
  );
}
