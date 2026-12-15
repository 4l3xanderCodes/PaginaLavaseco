import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { CONTACT_INFO, IMAGES } from '../data/lavamaticData';
import { ResilientImage } from './ResilientImage';

const DEFAULT_ZOOM = 16;
const MIN_ZOOM = 14;
const MAX_ZOOM = 19;

// Rango permitido alrededor del local (~500 m); si el usuario se pasa, el mapa vuelve a centrar
const INNER_MAX_LAT_OFFSET = 0.0045;
const INNER_MAX_LNG_OFFSET = 0.0055;

// Límite exterior suave para mantener el mapa dentro de Santiago Centro
const OUTER_MAX_LAT_OFFSET = 0.012;
const OUTER_MAX_LNG_OFFSET = 0.014;

const PLACE_SEARCH_KEY = 'lavaseco-lavamatic-san-martin-91';

interface StoreLocation {
  lat: number;
  lng: number;
  name: string;
  address: string;
}

interface MapBoundaryControllerProps {
  storeLocation: StoreLocation;
  onRecenterNotice: () => void;
}

function MapBoundaryController({
  storeLocation,
  onRecenterNotice,
}: MapBoundaryControllerProps) {
  const map = useMap();
  const isRecenteringRef = useRef(false);
  const recenterTimerRef = useRef<number | null>(null);
  const onNoticeRef = useRef(onRecenterNotice);
  onNoticeRef.current = onRecenterNotice;

  const recenterToStore = useCallback(
    (showNotice: boolean) => {
      if (!map) return;
      isRecenteringRef.current = true;
      map.panTo({ lat: storeLocation.lat, lng: storeLocation.lng });
      const currentZoom = map.getZoom();
      if (typeof currentZoom === 'number' && currentZoom < DEFAULT_ZOOM - 1) {
        map.setZoom(DEFAULT_ZOOM);
      }
      if (showNotice) {
        onNoticeRef.current();
      }
      if (recenterTimerRef.current !== null) {
        window.clearTimeout(recenterTimerRef.current);
      }
      recenterTimerRef.current = window.setTimeout(() => {
        isRecenteringRef.current = false;
      }, 450);
    },
    [map, storeLocation.lat, storeLocation.lng]
  );

  useEffect(() => {
    if (!map) return;

    const checkBoundsAndRecenter = () => {
      if (isRecenteringRef.current) return;
      const center = map.getCenter();
      if (!center) return;

      const dLat = Math.abs(center.lat() - storeLocation.lat);
      const dLng = Math.abs(center.lng() - storeLocation.lng);

      if (dLat > INNER_MAX_LAT_OFFSET || dLng > INNER_MAX_LNG_OFFSET) {
        recenterToStore(true);
      }
    };

    const idleListener = map.addListener('idle', checkBoundsAndRecenter);
    const dragEndListener = map.addListener('dragend', checkBoundsAndRecenter);

    return () => {
      idleListener.remove();
      dragEndListener.remove();
      if (recenterTimerRef.current !== null) {
        window.clearTimeout(recenterTimerRef.current);
      }
    };
  }, [map, storeLocation.lat, storeLocation.lng, recenterToStore]);

  return (
    <div className="absolute bottom-3 left-3 z-10">
      <button
        type="button"
        onClick={() => recenterToStore(false)}
        className="inline-flex items-center gap-1.5 rounded bg-surface/95 hover:bg-primary-container text-on-surface border border-outline-variant px-3 py-2 font-label text-label-md shadow-md transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary whitespace-nowrap cursor-pointer"
      >
        <span
          className="material-symbols-outlined text-title-md text-primary"
          aria-hidden="true"
        >
          my_location
        </span>
        <span>Centrar en el local</span>
      </button>
    </div>
  );
}

function StoreMarkerWithInfoWindow({
  storeLocation,
}: {
  storeLocation: StoreLocation;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(false);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: storeLocation.lat, lng: storeLocation.lng }}
        title={storeLocation.name}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin
          background="#0284C7"
          borderColor="#0369A1"
          glyphColor="#FFFFFF"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 flex flex-col gap-1.5 text-on-surface">
            <strong className="font-headline text-label-lg text-on-surface">
              {storeLocation.name}
            </strong>
            <p className="font-body text-label-md text-on-surface-variant m-0">
              {storeLocation.address}
            </p>
            <a
              href={CONTACT_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label-md text-primary hover:text-primary-hover underline"
            >
              Abrir en Google Maps
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function StoreMapFallback({ message }: { message?: string }) {
  return (
    <a
      href={CONTACT_INFO.mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Ver ubicación de Lavaseco Lavamatic en Google Maps"
      className="relative block w-full h-full overflow-hidden bg-surface-alt"
    >
      <ResilientImage
        src={IMAGES.map}
        alt="Mapa de ubicación de Lavaseco Lavamatic en San Martín 91, Santiago Centro"
        fallbackIcon="map"
        fallbackLabel="San Martín 91, Santiago Centro — Ver en Google Maps"
        className="w-full h-full object-cover object-center"
        fallbackClassName="w-full h-full"
      />
      {message && (
        <div className="absolute bottom-3 left-3 right-3 rounded bg-surface/95 border border-outline-variant px-3 py-2 font-label text-label-sm text-on-surface shadow-sm">
          {message}
        </div>
      )}
    </a>
  );
}

function StoreMapContent() {
  const apiStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const [storeLocation, setStoreLocation] = useState<StoreLocation | null>(
    null
  );
  const [resolveError, setResolveError] = useState<string | null>(null);
  const [showRecenterNotice, setShowRecenterNotice] = useState(false);

  const inFlightRef = useRef<{
    key: string;
    promise: Promise<StoreLocation | null>;
  } | null>(null);
  const lastFetchedKeyRef = useRef<string | null>(null);
  const noticeTimerRef = useRef<number | null>(null);

  const placesReady = Boolean(placesLib);

  useEffect(() => {
    if (!placesReady || !placesLib) return;
    if (lastFetchedKeyRef.current === PLACE_SEARCH_KEY) return;

    let cancelled = false;

    const runSearch = async (): Promise<StoreLocation | null> => {
      const queries = [
        'Lavaseco Lavamatic, San Martín 91, Santiago Centro, Chile',
        'San Martín 91, Santiago Centro, Chile',
      ];

      for (const query of queries) {
        const { places } = await placesLib.Place.searchByText({
          textQuery: query,
          fields: ['displayName', 'location', 'formattedAddress'],
          language: 'es',
          region: 'cl',
          maxResultCount: 1,
        });

        const match = places?.[0];
        if (match?.location) {
          return {
            lat: match.location.lat(),
            lng: match.location.lng(),
            name: CONTACT_INFO.brandName,
            address: match.formattedAddress || CONTACT_INFO.addressFull,
          };
        }
      }

      return null;
    };

    const activePromise =
      inFlightRef.current?.key === PLACE_SEARCH_KEY
        ? inFlightRef.current.promise
        : (() => {
            const p = runSearch();
            inFlightRef.current = { key: PLACE_SEARCH_KEY, promise: p };
            return p;
          })();

    activePromise
      .then((resolved) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = PLACE_SEARCH_KEY;
        if (resolved) {
          setStoreLocation(resolved);
          setResolveError(null);
        } else {
          setResolveError('No se pudo ubicar la dirección en el mapa.');
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = PLACE_SEARCH_KEY;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('429') ||
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.toLowerCase().includes('quota')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setResolveError('Mapa interactivo no disponible temporalmente.');
      });

    return () => {
      cancelled = true;
    };
  }, [placesReady, placesLib]);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  const handleRecenterNotice = useCallback(() => {
    setShowRecenterNotice(true);
    if (noticeTimerRef.current !== null) {
      window.clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = window.setTimeout(() => {
      setShowRecenterNotice(false);
    }, 2400);
  }, []);

  const outerRestriction = useMemo(() => {
    if (!storeLocation) return undefined;
    return {
      latLngBounds: {
        north: storeLocation.lat + OUTER_MAX_LAT_OFFSET,
        south: storeLocation.lat - OUTER_MAX_LAT_OFFSET,
        east: storeLocation.lng + OUTER_MAX_LNG_OFFSET,
        west: storeLocation.lng - OUTER_MAX_LNG_OFFSET,
      },
      strictBounds: false,
    };
  }, [storeLocation]);

  if (
    apiStatus === APILoadingStatus.FAILED ||
    apiStatus === APILoadingStatus.AUTH_FAILURE ||
    resolveError
  ) {
    return <StoreMapFallback message={resolveError ?? undefined} />;
  }

  if (!storeLocation) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-surface-alt text-on-surface-variant p-6">
        <span
          className="material-symbols-outlined text-headline-md text-primary animate-pulse"
          aria-hidden="true"
        >
          map
        </span>
        <span className="font-label text-label-md">
          Cargando mapa interactivo...
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={{ lat: storeLocation.lat, lng: storeLocation.lng }}
        defaultZoom={DEFAULT_ZOOM}
        minZoom={MIN_ZOOM}
        maxZoom={MAX_ZOOM}
        restriction={outerRestriction}
        gestureHandling="greedy"
        mapTypeControl={false}
        streetViewControl={false}
        fullscreenControl={true}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <StoreMarkerWithInfoWindow storeLocation={storeLocation} />
        <MapBoundaryController
          storeLocation={storeLocation}
          onRecenterNotice={handleRecenterNotice}
        />
      </GoogleMap>

      {showRecenterNotice && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 z-10 rounded bg-surface/95 border border-outline-variant px-3.5 py-1.5 shadow-md font-label text-label-sm text-on-surface whitespace-nowrap"
        >
          Límite del mapa alcanzado — volviendo al local
        </div>
      )}
    </div>
  );
}

export function StoreMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey || apiKey === 'MY_GOOGLE_MAPS_API_KEY') {
    return <StoreMapFallback />;
  }

  return (
    <APIProvider
      apiKey={apiKey}
      language="es"
      region="CL"
      libraries={['places', 'marker']}
    >
      <StoreMapContent />
    </APIProvider>
  );
}
