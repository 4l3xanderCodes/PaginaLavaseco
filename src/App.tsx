/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ContactanosView } from './components/ContactanosView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HorariosView } from './components/HorariosView';
import { InicioView } from './components/InicioView';
import { ResilientImage } from './components/ResilientImage';
import { IMAGES, ViewKey } from './data/lavamaticData';

const TITLES: Record<ViewKey, string> = {
  inicio: 'Lavaseco Lavamatic — Inicio',
  horarios: 'Lavaseco Lavamatic — Horarios',
  contactanos: 'Lavaseco Lavamatic — Contáctanos',
};

export default function App() {
  const [currentView, setCurrentView] = useState<ViewKey>('inicio');

  useEffect(() => {
    document.title = TITLES[currentView];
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

      <Header currentView={currentView} onNavigate={handleNavigate} />

      <main className="min-h-screen pt-20 sm:pt-24 pb-48 md:pb-24">
        {currentView === 'inicio' && <InicioView />}
        {currentView === 'horarios' && <HorariosView />}
        {currentView === 'contactanos' && <ContactanosView />}
      </main>

      <Footer />
    </div>
  );
}
