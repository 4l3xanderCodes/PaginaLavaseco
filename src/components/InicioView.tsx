import { CONTACT_INFO, IMAGES, SERVICES } from '../data/lavamaticData';
import { ResilientImage } from './ResilientImage';

export function InicioView() {
  return (
    <div id="vista-inicio">
      {/* Sección Quiénes somos (fondo blanco puro translúcido) */}
      <section className="bg-surface/75 py-12 sm:py-16 border-b border-outline-variant">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
          <div className="max-w-3xl mx-auto text-center flex flex-col gap-5">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Quiénes somos
            </h1>
            <div className="flex flex-col gap-4 text-left sm:text-center">
              <p className="font-body text-body-lg text-on-surface text-pretty">
                En Lavaseco Lavamatic Ltda. nos dedicamos al cuidado integral de tus prendas y textiles del hogar en el corazón de Santiago. Con una sólida trayectoria desde 2000, nos hemos consolidado como una alternativa confiable, cercana y eficiente para quienes buscan resultados impecables en cada entrega.
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Combinamos experiencia en el oficio con procesos cuidadosos de lavado, lavaseco, planchado y composturas, tratando cada prenda según las exigencias de su tela y confección. Sabemos lo importante que es tu ropa en el día a día y en ocasiones especiales, por eso trabajamos con dedicación, puntualidad y atención personalizada.
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Nuestro compromiso es ofrecer un servicio de calidad que simplifique tu rutina, respaldado por la confianza de nuestros clientes particulares y convenios institucionales.
              </p>
            </div>

            {/* Horario referencial */}
            <div className="inline-flex flex-wrap items-center justify-center gap-2 self-center rounded-full bg-primary-container px-5 py-2.5 border border-outline-variant">
              <span
                className="material-symbols-outlined text-title-md text-primary"
                aria-hidden="true"
              >
                schedule
              </span>
              <span className="font-label text-label-md text-on-primary-container">
                {CONTACT_INFO.hoursBanner}
              </span>
            </div>
          </div>

          {/* Fotografía del local debajo de Quiénes somos */}
          <div className="w-full max-w-2xl mx-auto">
            <figure className="overflow-hidden rounded-2xl shadow-md border border-outline-variant bg-surface">
              <ResilientImage
                src={IMAGES.storefront}
                alt="Fachada e interior del local Lavaseco Lavamatic en San Martín 91, Santiago Centro"
                fallbackIcon="storefront"
                fallbackLabel="Lavaseco Lavamatic — San Martín 91, Santiago Centro"
                className="w-full h-auto block"
                fallbackClassName="w-full min-h-64"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Sección Nuestros Servicios (fondo gris hielo muy suave) */}
      <section className="bg-surface-alt/80 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg text-on-surface text-balance">
              Nuestros Servicios
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Soluciones especializadas para el cuidado diario y delicado de tu vestuario y hogar.
            </p>
          </div>

          {/* Grilla responsiva: 3 columnas en escritorio, 1 en móvil */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="h-full flex flex-col gap-3 rounded-lg bg-surface border border-outline-variant p-6 shadow-sm"
              >
                <div className="w-12 h-12 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center">
                  <span
                    className="material-symbols-outlined text-headline-md text-primary"
                    aria-hidden="true"
                  >
                    {service.icon}
                  </span>
                </div>
                <header>
                  <h3 className="font-headline text-title-lg text-on-surface">
                    {service.title}
                  </h3>
                </header>
                <div>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {service.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sección Ubicación y Mapa (fondo blanco puro translúcido) */}
      <section className="bg-surface/75 py-12 sm:py-16 border-t border-outline-variant">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg text-on-surface text-balance">
              Dónde encontrarnos
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Visítanos en el corazón de Santiago Centro, a pasos del Metro Moneda y Los Héroes.
            </p>
          </div>

          <div className="rounded-2xl bg-surface border border-outline-variant shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Imagen de Maps */}
            <a
              href={CONTACT_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ver ubicación de Lavaseco Lavamatic en Google Maps"
              className="lg:col-span-7 block overflow-hidden bg-surface-alt border-b lg:border-b-0 lg:border-r border-outline-variant"
            >
              <ResilientImage
                src={IMAGES.map}
                alt="Mapa de ubicación de Lavaseco Lavamatic en San Martín 91, Santiago Centro"
                fallbackIcon="map"
                fallbackLabel="San Martín 91, Santiago Centro — Ver en Google Maps"
                className="w-full h-72 sm:h-80 lg:h-full object-cover object-center"
                fallbackClassName="w-full h-72 sm:h-80 lg:h-full"
              />
            </a>

            {/* Leyenda: Nombre, horario y ubicación */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-primary-hover uppercase tracking-wider">
                    {CONTACT_INFO.branchLabel}
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface">
                    {CONTACT_INFO.brandName}
                  </h3>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-md bg-primary-container flex items-center justify-center shrink-0">
                      <span
                        className="material-symbols-outlined text-title-md text-primary"
                        aria-hidden="true"
                      >
                        location_on
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-label text-label-md text-on-surface">
                        Ubicación
                      </span>
                      <span className="font-body text-body-md text-on-surface-variant">
                        {CONTACT_INFO.addressFull}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-md bg-primary-container flex items-center justify-center shrink-0">
                      <span
                        className="material-symbols-outlined text-title-md text-primary"
                        aria-hidden="true"
                      >
                        schedule
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-label text-label-md text-on-surface">
                        Horario de atención
                      </span>
                      <span className="font-body text-body-md text-on-surface-variant">
                        {CONTACT_INFO.hoursWeekdays}
                      </span>
                      <span className="font-body text-body-md text-on-surface-variant">
                        {CONTACT_INFO.hoursSaturday}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={CONTACT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded bg-primary hover:bg-primary-hover text-on-primary hover:text-surface font-label text-label-lg px-5 py-3 shadow-sm transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap"
              >
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  map
                </span>
                <span>Abrir en Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
