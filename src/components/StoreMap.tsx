import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
  useMapEvents,
} from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { CONTACT_INFO } from '../data/lavamaticData';

const DEFAULT_ZOOM = 16;
const MIN_ZOOM = 14;
const MAX_ZOOM = 19;

/** San Martín 91, Santiago Centro (Nominatim / OSM) */
const STORE_LOCATION = {
  lat: -33.4429332,
  lng: -70.6575675,
  name: CONTACT_INFO.brandName,
  address: CONTACT_INFO.addressFull,
} as const;

/** Si el usuario se aleja demasiado, recentramos (~500 m) */
const INNER_MAX_LAT_OFFSET = 0.0045;
const INNER_MAX_LNG_OFFSET = 0.0055;

const OUTER_MAX_LAT_OFFSET = 0.012;
const OUTER_MAX_LNG_OFFSET = 0.014;

const markerIcon = L.divIcon({
  className: 'lavamatic-marker',
  html: `<span class="material-symbols-outlined" style="
    display:flex;align-items:center;justify-content:center;
    width:40px;height:40px;border-radius:9999px;
    background:#0284C7;color:#fff;font-size:22px;
    box-shadow:0 2px 8px rgba(0,0,0,.25);border:2px solid #0369A1;
    line-height:1;
  ">local_laundry_service</span>`,
  iconSize: [40, 40],
  // Ancla al centro del círculo (no a un tip de pin)
  iconAnchor: [20, 20],
  popupAnchor: [0, -22],
});

function MapBoundaryController({
  onRecenterNotice,
}: {
  onRecenterNotice: () => void;
}) {
  const map = useMap();
  const isRecenteringRef = useRef(false);
  const recenterTimerRef = useRef<number | null>(null);
  const onNoticeRef = useRef(onRecenterNotice);
  onNoticeRef.current = onRecenterNotice;

  const recenterToStore = useCallback(
    (showNotice: boolean) => {
      isRecenteringRef.current = true;
      map.panTo([STORE_LOCATION.lat, STORE_LOCATION.lng]);
      const currentZoom = map.getZoom();
      if (currentZoom < DEFAULT_ZOOM - 1) {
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
    [map]
  );

  useMapEvents({
    dragend() {
      if (isRecenteringRef.current) return;
      const center = map.getCenter();
      const dLat = Math.abs(center.lat - STORE_LOCATION.lat);
      const dLng = Math.abs(center.lng - STORE_LOCATION.lng);
      if (dLat > INNER_MAX_LAT_OFFSET || dLng > INNER_MAX_LNG_OFFSET) {
        recenterToStore(true);
      }
    },
  });

  useEffect(() => {
    return () => {
      if (recenterTimerRef.current !== null) {
        window.clearTimeout(recenterTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="absolute bottom-3 left-3 z-[1000]">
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

export function StoreMap() {
  const [showRecenterNotice, setShowRecenterNotice] = useState(false);
  const noticeTimerRef = useRef<number | null>(null);

  const maxBounds = useMemo(() => {
    return L.latLngBounds(
      [
        STORE_LOCATION.lat - OUTER_MAX_LAT_OFFSET,
        STORE_LOCATION.lng - OUTER_MAX_LNG_OFFSET,
      ],
      [
        STORE_LOCATION.lat + OUTER_MAX_LAT_OFFSET,
        STORE_LOCATION.lng + OUTER_MAX_LNG_OFFSET,
      ]
    );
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

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  const osmDirectionsUrl = `https://www.openstreetmap.org/?mlat=${STORE_LOCATION.lat}&mlon=${STORE_LOCATION.lng}#map=${DEFAULT_ZOOM}/${STORE_LOCATION.lat}/${STORE_LOCATION.lng}`;

  return (
    <div className="relative w-full h-full min-h-[inherit]">
      <MapContainer
        center={[STORE_LOCATION.lat, STORE_LOCATION.lng]}
        zoom={DEFAULT_ZOOM}
        minZoom={MIN_ZOOM}
        maxZoom={MAX_ZOOM}
        maxBounds={maxBounds}
        maxBoundsViscosity={0.85}
        scrollWheelZoom
        className="w-full h-full z-0"
        style={{ width: '100%', height: '100%', minHeight: '280px' }}
        attributionControl
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker
          position={[STORE_LOCATION.lat, STORE_LOCATION.lng]}
          icon={markerIcon}
        >
          <Popup>
            <div className="flex flex-col gap-1.5 text-on-surface min-w-[160px]">
              <strong className="font-headline text-label-lg">
                {STORE_LOCATION.name}
              </strong>
              <p className="font-body text-label-md text-on-surface-variant m-0">
                {STORE_LOCATION.address}
              </p>
              <a
                href={CONTACT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-md text-primary hover:text-primary-hover underline"
              >
                Abrir en Google Maps
              </a>
              <a
                href={osmDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-md text-primary hover:text-primary-hover underline"
              >
                Ver en OpenStreetMap
              </a>
            </div>
          </Popup>
        </Marker>
        <MapBoundaryController onRecenterNotice={handleRecenterNotice} />
      </MapContainer>

      {showRecenterNotice && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 z-[1000] rounded bg-surface/95 border border-outline-variant px-3.5 py-1.5 shadow-md font-label text-label-sm text-on-surface whitespace-nowrap"
        >
          Límite del mapa alcanzado — volviendo al local
        </div>
      )}
    </div>
  );
}
