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
        {currentView === 'inicio' ? <InicioView /> : <ContactanosView />}
      </main>

      {/* Barra inferior fija: compacta y legible */}
      <Footer />
    </div>
  );
}
