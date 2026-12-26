import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  ArrowRight,
  Clock,
  Layers,
  Map as MapIcon,
  Maximize2,
  MessageCircle,
  Minus,
  Navigation,
  Plus,
  RotateCcw,
  Route,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  buildOrlandoItinerary,
  ORLANDO_DRIVE_MATRIX,
  ORLANDO_ORIGIN_HUBS,
  ORLANDO_VIBES,
  ORLANDO_ZONES,
  OrlandoOriginId,
  OrlandoVibe,
  OrlandoZone,
  OrlandoZoneId,
  ParkMapId,
} from '../data/orlandoMapData';
import {
  MapBaseLayer,
  ORLANDO_ORIGIN_COORDS,
  ORLANDO_ZONE_COORDS,
  PUBLIC_TILE_LAYERS,
} from '../data/orlandoRealCoords';
import { buildWhatsappUrl } from '../utils/whatsapp';

interface OrlandoInteractiveMapProps {
  whatsappNumber?: string;
  onSelectParkMap: (parkId: ParkMapId) => void;
}

const ATLAS_ZONE_INK: Record<OrlandoZoneId, string> = {
  'disney-world': '#6B3F9B',
  'disney-springs': '#2B7A54',
  seaworld: '#1D6B94',
  'discovery-cove': '#C2741F',
  'universal-resort': '#1D7466',
  'icon-park': '#B03C6E',
  outlets: '#A17419',
  legoland: '#B83D35',
  'mco-airport': '#2E5B88',
};

const ORLANDO_CORE_BOUNDS = L.latLngBounds([
  [28.31, -81.625],
  [28.505, -81.28],
]);

const ORLANDO_FIT_OPTS: L.FitBoundsOptions = {
  paddingTopLeft: [44, 28],
  paddingBottomRight: [44, 28],
};

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export const OrlandoInteractiveMap: React.FC<OrlandoInteractiveMapProps> = ({
  whatsappNumber,
  onSelectParkMap,
}) => {
  const [selectedVibes, setSelectedVibes] = useState<OrlandoVibe[]>([]);
  const [activeZoneId, setActiveZoneId] = useState<OrlandoZoneId>('disney-world');
  const [originId, setOriginId] = useState<OrlandoOriginId>('idrive');
  const [showRoute, setShowRoute] = useState(true);
  const [baseLayer, setBaseLayer] = useState<MapBaseLayer>('street');
  const [liveRoute, setLiveRoute] = useState<{
    coords: [number, number][];
    km: string;
    minutes: string;
  } | null>(null);

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersGroupRef = useRef<L.LayerGroup | null>(null);
  const routeGroupRef = useRef<L.LayerGroup | null>(null);

  const toggleVibe = (id: OrlandoVibe) => {
    setSelectedVibes((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id],
    );
  };

  const zoneMatches = (zone: OrlandoZone) => {
    if (selectedVibes.length === 0) return true;
    return selectedVibes.some((v) => zone.vibes.includes(v));
  };

  const matchScore = (zone: OrlandoZone) => {
    if (selectedVibes.length === 0) return 0;
    return selectedVibes.filter((v) => zone.vibes.includes(v)).length;
  };

  const matchingZones = useMemo(() => {
    return ORLANDO_ZONES.filter(zoneMatches).sort((a, b) => {
      const diff = matchScore(b) - matchScore(a);
      return diff !== 0 ? diff : a.itineraryOrder - b.itineraryOrder;
    });
  }, [selectedVibes]);

  const activeZone =
    ORLANDO_ZONES.find((z) => z.id === activeZoneId) || ORLANDO_ZONES[0];
  const activeOrigin =
    ORLANDO_ORIGIN_HUBS.find((o) => o.id === originId) || ORLANDO_ORIGIN_HUBS[1];

  const fallbackRouteInfo = ORLANDO_DRIVE_MATRIX[originId][activeZone.id];
  const displayTime = liveRoute ? liveRoute.minutes : fallbackRouteInfo.time;
  const displayKm = liveRoute ? liveRoute.km : fallbackRouteInfo.km;

  const itinerary = useMemo(
    () => buildOrlandoItinerary(selectedVibes),
    [selectedVibes],
  );

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      zoomControl: false,
      scrollWheelZoom: false,
      attributionControl: true,
      zoomSnap: 0.25,
      zoomDelta: 0.5,
      minZoom: 9,
      maxZoom: 18,
    });

    map.invalidateSize({ animate: false });
    map.fitBounds(ORLANDO_CORE_BOUNDS, ORLANDO_FIT_OPTS);

    const layerCfg = PUBLIC_TILE_LAYERS.street;
    tileLayerRef.current = L.tileLayer(layerCfg.url, {
      attribution: layerCfg.attribution,
      maxZoom: layerCfg.maxZoom,
    }).addTo(map);

    routeGroupRef.current = L.layerGroup().addTo(map);
    markersGroupRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    resizeObserver.observe(mapContainerRef.current);

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapInstanceRef.current = null;
      tileLayerRef.current = null;
      markersGroupRef.current = null;
      routeGroupRef.current = null;
    };
  }, []);

  // Swap between real public OpenStreetMap & Satellite imagery
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }
    const cfg = PUBLIC_TILE_LAYERS[baseLayer];
    tileLayerRef.current = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      maxZoom: cfg.maxZoom,
    }).addTo(map);
    tileLayerRef.current.bringToBack();
  }, [baseLayer]);

  // Fetch real driving road geometry via public OSRM (falls back gracefully to dashed line)
  useEffect(() => {
    const start = ORLANDO_ORIGIN_COORDS[originId];
    const end = ORLANDO_ZONE_COORDS[activeZone.id];
    const distDeg = Math.hypot(start[0] - end[0], start[1] - end[1]);
    if (!showRoute || distDeg < 0.002) {
      setLiveRoute(null);
      return;
    }

    const controller = new AbortController();
    const url = `https://router.project-osrm.org/route/v1/driving/${start[1]},${start[0]};${end[1]},${end[0]}?overview=full&geometries=geojson`;

    fetch(url, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('osrm-error'))))
      .then((data) => {
        const route = data?.routes?.[0];
        if (!route?.geometry?.coordinates?.length) {
          setLiveRoute(null);
          return;
        }
        const latLngs: [number, number][] = route.geometry.coordinates.map(
          ([lng, lat]: [number, number]) => [lat, lng],
        );
        const kmVal = Math.max(1, Math.round(route.distance / 1000));
        const minVal = Math.max(3, Math.round(route.duration / 60));
        setLiveRoute({
          coords: latLngs,
          km: `${kmVal} km`,
          minutes: `~${minVal} min`,
        });
      })
      .catch(() => {
        setLiveRoute(null);
      });

    return () => controller.abort();
  }, [originId, activeZone.id, showRoute]);

  // Render real GPS markers for all 9 zones + origin marker
  useEffect(() => {
    const markersGroup = markersGroupRef.current;
    if (!markersGroup) return;
    markersGroup.clearLayers();

    if (showRoute) {
      const originPos = ORLANDO_ORIGIN_COORDS[originId];
      const originIcon = L.divIcon({
        className: 'odyssey-div-pin',
        iconSize: [24, 24],
        iconAnchor: [12, 12],
        html: `<div style="width:20px;height:20px;border-radius:9999px;background:#FFFDF8;border:3px solid #1B2D3A;box-shadow:0 2px 8px rgba(0,0,0,0.35);display:flex;align-items:center;justify-content:center;"><span style="width:6px;height:6px;border-radius:9999px;background:#1B2D3A;"></span></div>`,
      });
      L.marker(originPos, { icon: originIcon, interactive: false, zIndexOffset: 200 }).addTo(
        markersGroup,
      );
    }

    const alwaysLabelIds = new Set<OrlandoZoneId>([
      'disney-world',
      'universal-resort',
      'mco-airport',
      'legoland',
    ]);

    ORLANDO_ZONES.forEach((zone) => {
      const pos = ORLANDO_ZONE_COORDS[zone.id];
      const isActive = zone.id === activeZoneId;
      const matched = zoneMatches(zone);
      const ink = ATLAS_ZONE_INK[zone.id];
      const score = matchScore(zone);
      const showLabel = isActive || alwaysLabelIds.has(zone.id);
      const scoreSuffix =
        selectedVibes.length > 0 && score > 0
          ? ` <span style="color:${isActive ? '#DFC18C' : ink};font-weight:800;">· ${score}/${selectedVibes.length}</span>`
          : '';

      const pinBg = isActive ? '#1B2D3A' : ink;
      const opacity = matched ? 1 : 0.35;
      const ring = isActive
        ? `0 0 0 3px #FFFDF8, 0 0 0 5px ${ink}, 0 6px 14px rgba(0,0,0,0.4)`
        : '0 2px 8px rgba(0,0,0,0.32)';

      const labelAbove = zone.id === 'universal-resort';
      const labelHtml = showLabel
        ? `<span style="${labelAbove ? 'margin-bottom:3px;' : 'margin-top:3px;'}padding:1px 7px;border-radius:6px;background:${isActive ? '#1B2D3A' : 'rgba(255,253,248,0.95)'};color:${isActive ? '#FFFDF8' : '#1B2D3A'};border:1px solid ${isActive ? '#1B2D3A' : '#C9BC9F'};font-size:10px;font-weight:700;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,0.18);">${escapeHtml(zone.shortName)}${scoreSuffix}</span>`
        : '';

      const iconHtml = `
        <div style="position:relative;display:flex;flex-direction:column;align-items:center;opacity:${opacity};transform:translateY(-4px);">
          ${labelAbove ? labelHtml : ''}
          <div style="width:${isActive ? 32 : 26}px;height:${isActive ? 32 : 26}px;border-radius:9999px;background:${pinBg};border:2.5px solid #FFFDF8;box-shadow:${ring};display:flex;align-items:center;justify-content:center;transition:transform 0.15s ease;">
            ${
              zone.id === 'mco-airport'
                ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#FFFDF8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>'
                : '<span style="width:7px;height:7px;border-radius:9999px;background:#FFFDF8;"></span>'
            }
          </div>
          ${!labelAbove ? labelHtml : ''}
        </div>
      `;

      const icon = L.divIcon({
        className: 'odyssey-div-pin',
        iconSize: [showLabel ? 120 : 32, showLabel ? 48 : 32],
        iconAnchor: [showLabel ? 60 : 16, showLabel ? (labelAbove ? 34 : 18) : 16],
        html: iconHtml,
      });

      const marker = L.marker(pos, {
        icon,
        zIndexOffset: isActive ? 900 : showLabel ? 600 : matched ? 400 : 100,
        title: zone.name,
      });
      if (!showLabel) {
        marker.bindTooltip(
          `<span style="font-weight:700;color:#1B2D3A;">${escapeHtml(zone.shortName)}</span>`,
          { direction: 'top', offset: [0, -14] },
        );
      }
      marker.on('click', () => {
        setActiveZoneId(zone.id);
      });
      marker.addTo(markersGroup);
    });
  }, [activeZoneId, originId, selectedVibes, showRoute]);

  // Draw live driving route polyline (or fallback direct corridor line)
  useEffect(() => {
    const routeGroup = routeGroupRef.current;
    if (!routeGroup) return;
    routeGroup.clearLayers();

    if (!showRoute) return;
    const start = ORLANDO_ORIGIN_COORDS[originId];
    const end = ORLANDO_ZONE_COORDS[activeZone.id];
    const distDeg = Math.hypot(start[0] - end[0], start[1] - end[1]);
    if (distDeg < 0.002) return;

    const coords = liveRoute?.coords || [start, end];

    // White casing under route line so it reads crisply on BOTH street map & satellite
    L.polyline(coords, {
      color: '#FFFFFF',
      weight: 8,
      opacity: 0.9,
      lineCap: 'round',
      lineJoin: 'round',
    }).addTo(routeGroup);

    L.polyline(coords, {
      color: liveRoute ? '#1B2D3A' : ATLAS_ZONE_INK[activeZone.id],
      weight: 4,
      opacity: 0.95,
      dashArray: liveRoute ? undefined : '8 7',
      lineCap: 'round',
      lineJoin: 'round',
    }).addTo(routeGroup);
  }, [liveRoute, originId, activeZone.id, showRoute]);

  const handleZoomIn = () => mapInstanceRef.current?.zoomIn();
  const handleZoomOut = () => mapInstanceRef.current?.zoomOut();
  const handleResetBounds = () => {
    const map = mapInstanceRef.current;
    if (!map) return;
    map.invalidateSize({ animate: false });
    map.fitBounds(ORLANDO_CORE_BOUNDS, ORLANDO_FIT_OPTS);
  };

  const focusZoneOnMap = (zoneId: OrlandoZoneId, scroll = false) => {
    setActiveZoneId(zoneId);
    const pos = ORLANDO_ZONE_COORDS[zoneId];
    if (mapInstanceRef.current && pos) {
      mapInstanceRef.current.flyTo(pos, zoneId === 'legoland' ? 12 : 13, {
        duration: 0.85,
      });
    }
    if (scroll) {
      const mapEl = document.querySelector('#atlas-orlando-canvas');
      if (mapEl) {
        const rect = mapEl.getBoundingClientRect();
        if (rect.top < 0 || rect.top > window.innerHeight * 0.45) {
          mapEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    }
  };

  const selectedVibeLabels = selectedVibes
    .map((id) => ORLANDO_VIBES.find((v) => v.id === id)?.label)
    .filter(Boolean)
    .join(', ');

  const itineraryWaUrl = buildWhatsappUrl(
    whatsappNumber,
    selectedVibes.length > 0
      ? `Olá! Montei meu perfil no Mapa Real de Orlando da Odyssey Tur (${selectedVibeLabels}) e quero receber o roteiro ideal de ${itinerary.length} dias com ingressos.`
      : 'Olá! Vi o Mapa Real de Orlando da Odyssey Tur e gostaria de ajuda para montar meu roteiro ideal.',
  );

  const activeZoneWaUrl = buildWhatsappUrl(
    whatsappNumber,
    `Olá! Vi ${activeZone.name} no Mapa Real de Orlando da Odyssey Tur (saindo de ${activeOrigin.shortLabel}: ${displayTime}) e quero saber ingressos e dicas.`,
  );

  const handleOpenParkAttractions = (parkMapId: ParkMapId) => {
    onSelectParkMap(parkMapId);
    const el = document.querySelector('#mapa-atracoes-parques');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="mapa-orlando" className="relative py-20 lg:py-28">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#DFC18C]">
              Mapa real de Orlando · OpenStreetMap &amp; Satélite
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.1]">
              Cada parque no endereço exato. Rota real pelas rodovias.
            </h2>
            <p className="text-sm sm:text-base text-[#DCE8ED]/82 leading-relaxed max-w-xl">
              Explore o mapa público real de Orlando (com opção satélite), escolha de onde
              vai sair e veja o trajeto pelas estradas entre parques, compras e aeroporto.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowRoute((v) => !v)}
              aria-pressed={showRoute}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                showRoute
                  ? 'bg-[#B99A69] text-[#092B40] border-[#B99A69]'
                  : 'bg-white/[0.06] text-white border-white/20 hover:bg-white/[0.12]'
              }`}
            >
              <Route size={14} />
              {showRoute ? 'Rota real ativa' : 'Mostrar rota'}
            </button>
          </div>
        </div>

        {/* Preference + Origin Bar */}
        <div className="rounded-3xl border border-white/12 bg-white/[0.05] backdrop-blur-sm p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="space-y-2.5 min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-medium tracking-[0.1em] text-[#DFC18C] inline-flex items-center gap-2">
                <Sparkles size={14} />
                Estilo de viagem
              </p>
              <span className="text-xs text-[#DCE8ED]/70 tabular-nums">
                {selectedVibes.length === 0
                  ? '9 regiões visíveis'
                  : `${matchingZones.length} de ${ORLANDO_ZONES.length} recomendadas`}
              </span>
              {selectedVibes.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedVibes([])}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#DFC18C] hover:text-white transition-colors whitespace-nowrap"
                >
                  <RotateCcw size={12} />
                  Limpar
                </button>
              )}
            </div>
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-0.5">
              {ORLANDO_VIBES.map((vibe) => {
                const active = selectedVibes.includes(vibe.id);
                return (
                  <button
                    key={vibe.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleVibe(vibe.id)}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#B99A69] text-[#092B40] border-[#B99A69]'
                        : 'bg-[#072132]/85 text-[#DCE8ED] border-white/15 hover:border-[#B99A69]/60 hover:text-white'
                    }`}
                  >
                    {vibe.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5 xl:pl-6 xl:border-l xl:border-white/12 shrink-0">
            <p className="text-xs font-medium tracking-[0.1em] text-[#DFC18C] inline-flex items-center gap-1.5">
              <Navigation size={13} />
              Partindo de (base do hotel)
            </p>
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {ORLANDO_ORIGIN_HUBS.map((hub) => {
                const active = hub.id === originId;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setOriginId(hub.id)}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-[#092B40] border-white'
                        : 'bg-[#072132]/85 text-[#DCE8ED] border-white/15 hover:border-white/40 hover:text-white'
                    }`}
                  >
                    {hub.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Real Map Board + Inspector */}
        <div
          id="atlas-orlando-canvas"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start scroll-mt-24"
        >
          {/* Left: Real OpenStreetMap / Satellite Board */}
          <div className="lg:col-span-8 relative rounded-[28px] overflow-hidden border border-[#D4C8AE] bg-[#F4EFE2] shadow-2xl shadow-black/45 flex flex-col">
            {/* Top Bar: Street/Satellite switcher + Live Route Readout */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-2.5 bg-[#EFE8D8] border-b border-[#D8CCB3] text-[#1B2D3A]">
              <div className="flex items-center gap-1 p-0.5 rounded-full bg-[#E3DAC6] border border-[#CCC0A6]">
                <button
                  type="button"
                  onClick={() => setBaseLayer('street')}
                  aria-pressed={baseLayer === 'street'}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold transition-colors whitespace-nowrap ${
                    baseLayer === 'street'
                      ? 'bg-[#1B2D3A] text-white'
                      : 'text-[#394A56] hover:text-[#1B2D3A]'
                  }`}
                >
                  <MapIcon size={12} />
                  Mapa real
                </button>
                <button
                  type="button"
                  onClick={() => setBaseLayer('satellite')}
                  aria-pressed={baseLayer === 'satellite'}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold transition-colors whitespace-nowrap ${
                    baseLayer === 'satellite'
                      ? 'bg-[#1B2D3A] text-white'
                      : 'text-[#394A56] hover:text-[#1B2D3A]'
                  }`}
                >
                  <Layers size={12} />
                  Satélite
                </button>
              </div>

              <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold tabular-nums whitespace-nowrap">
                <span className="hidden sm:inline text-[#536470] font-normal">
                  {activeOrigin.shortLabel} → {activeZone.shortName}:
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#1B2D3A] text-[#FFFDF8]">
                  {displayTime}
                </span>
                <span className="text-[#4E5F6B] font-medium">{displayKm}</span>
              </div>
            </div>

            {/* Leaflet Container */}
            <div className="relative odyssey-map-root w-full h-[380px] sm:h-[480px] lg:h-[520px]">
              <div ref={mapContainerRef} className="w-full h-full" />

              {/* Custom Zoom / Reset Controls */}
              <div className="absolute top-3 right-3 z-[450] flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={handleZoomIn}
                  aria-label="Aumentar zoom"
                  className="w-9 h-9 rounded-lg bg-[#FFFDF8]/95 border border-[#C7B99D] text-[#1B2D3A] flex items-center justify-center shadow-md hover:bg-white transition-colors"
                >
                  <Plus size={16} />
                </button>
                <button
                  type="button"
                  onClick={handleZoomOut}
                  aria-label="Diminuir zoom"
                  className="w-9 h-9 rounded-lg bg-[#FFFDF8]/95 border border-[#C7B99D] text-[#1B2D3A] flex items-center justify-center shadow-md hover:bg-white transition-colors"
                >
                  <Minus size={16} />
                </button>
                <button
                  type="button"
                  onClick={handleResetBounds}
                  aria-label="Ver região central de Orlando"
                  title="Ver Orlando completa"
                  className="w-9 h-9 rounded-lg bg-[#1B2D3A] text-[#FFFDF8] flex items-center justify-center shadow-md hover:bg-[#0D4260] transition-colors"
                >
                  <Maximize2 size={14} />
                </button>
              </div>
            </div>

            {/* Quick Zone Strip (both desktop & mobile for rapid jumping) */}
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar px-3.5 sm:px-5 py-2.5 border-t border-[#D8CCB3] bg-[#EFE8D8]">
              {ORLANDO_ZONES.map((z) => {
                const active = z.id === activeZoneId;
                const matched = zoneMatches(z);
                const ink = ATLAS_ZONE_INK[z.id];
                return (
                  <button
                    key={`strip-${z.id}`}
                    type="button"
                    onClick={() => focusZoneOnMap(z.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold border whitespace-nowrap shrink-0 transition-all ${
                      active
                        ? 'bg-[#1B2D3A] text-[#FFFDF8] border-[#1B2D3A]'
                        : matched
                        ? 'bg-[#FFFDF8] text-[#1B2D3A] border-[#C9BC9F] hover:border-[#1B2D3A]'
                        : 'bg-transparent text-[#6E6759] border-[#D8CCB3] opacity-55'
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: ink }}
                    />
                    {z.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Panel: Selected Zone Editorial Card */}
          <div className="lg:col-span-4 rounded-[28px] overflow-hidden border border-[#D4C8AE] bg-[#FCFBF7] text-[#1B2D3A] shadow-2xl shadow-black/35 flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeZone.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col h-full"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1B2D3A]">
                  <img
                    src={activeZone.image}
                    alt={activeZone.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#132533] via-[#132533]/35 to-transparent"
                  />
                  <div className="absolute top-3.5 left-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#FFFDF8]/95 text-[#1B2D3A] border border-[#D4C8AE] shadow-sm">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: ATLAS_ZONE_INK[activeZone.id] }}
                      />
                      {activeZone.region}
                    </span>
                  </div>
                  <div className="absolute bottom-3.5 left-5 right-5">
                    <h3 className="font-display text-2xl sm:text-[28px] text-white leading-tight">
                      {activeZone.name}
                    </h3>
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-4">
                    <p className="text-sm text-[#394D5A] leading-relaxed">
                      {activeZone.summary}
                    </p>

                    {/* Live Driving Route Readout */}
                    <div className="rounded-2xl bg-[#F2ECE0] border border-[#DBD0B8] p-3.5 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-[0.12em] font-bold text-[#7A6B50]">
                          Rota saindo de {activeOrigin.shortLabel}
                        </p>
                        <p className="text-xs font-semibold text-[#1B2D3A] truncate mt-0.5">
                          {liveRoute ? 'Trajeto real pelas rodovias' : fallbackRouteInfo.via}
                        </p>
                      </div>
                      <div className="text-right shrink-0 tabular-nums">
                        <p className="text-base font-extrabold text-[#1B2D3A] leading-none">
                          {displayTime}
                        </p>
                        <p className="text-[11px] text-[#5C6B75] mt-0.5">
                          {displayKm}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center py-2.5 px-2 rounded-xl border border-[#E4DAC5] bg-white">
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-[#7C6D52]">
                          Do MCO
                        </p>
                        <p className="text-xs font-bold text-[#1B2D3A] mt-0.5 tabular-nums">
                          {ORLANDO_DRIVE_MATRIX.mco[activeZone.id].time}
                        </p>
                      </div>
                      <div className="border-x border-[#E4DAC5] px-1">
                        <p className="text-[10px] uppercase tracking-wider text-[#7C6D52]">
                          Disney
                        </p>
                        <p className="text-xs font-bold text-[#1B2D3A] mt-0.5 tabular-nums">
                          {ORLANDO_DRIVE_MATRIX.disney[activeZone.id].time}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-[#7C6D52]">
                          I-Drive
                        </p>
                        <p className="text-xs font-bold text-[#1B2D3A] mt-0.5 tabular-nums">
                          {ORLANDO_DRIVE_MATRIX.idrive[activeZone.id].time}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#455866]">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={13} className="text-[#9A7A4A]" />
                        {activeZone.idealTime}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users size={13} className="text-[#9A7A4A]" />
                        {activeZone.profile}
                      </span>
                    </div>

                    <div className="space-y-1.5 pt-3 border-t border-[#E4DAC5]">
                      <p className="text-[11px] font-bold tracking-[0.1em] text-[#8F703F]">
                        Principais destaques
                      </p>
                      <ul className="space-y-1 text-xs sm:text-sm text-[#243744]">
                        {activeZone.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                              style={{ backgroundColor: ATLAS_ZONE_INK[activeZone.id] }}
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-[#E4DAC5] space-y-1">
                      <p className="text-[11px] font-bold tracking-[0.1em] text-[#8F703F]">
                        Dica de logística
                      </p>
                      <p className="text-xs text-[#455866] leading-relaxed">
                        {activeZone.insiderTip}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 pt-2">
                    {activeZone.defaultParkMapId && (
                      <button
                        type="button"
                        onClick={() => handleOpenParkAttractions(activeZone.defaultParkMapId!)}
                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#1B2D3A] text-white text-xs font-semibold hover:bg-[#0D4260] transition-colors"
                      >
                        Abrir mapa real do parque
                        <ArrowRight size={14} />
                      </button>
                    )}

                    {activeZoneWaUrl && (
                      <a
                        href={activeZoneWaUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#1B2D3A]/25 text-[#1B2D3A] text-xs font-semibold hover:bg-[#F2ECE0] transition-colors"
                      >
                        <MessageCircle size={14} />
                        Consultar {activeZone.shortName}
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Dynamic Proximity-Based Itinerary — White Contrast Highlight Card */}
        <div className="relative bg-white text-[#092B40] rounded-[32px] overflow-hidden px-6 py-10 sm:px-10 lg:px-12 lg:py-12 shadow-2xl shadow-black/30">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 w-[360px] h-[360px] rounded-full bg-[#DCE8ED]/55"
          />

          <div className="relative z-10 space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#9A7A4A]">
                  Roteiro ideal por proximidade
                </p>
                <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl text-[#092B40] leading-tight">
                  {selectedVibes.length === 0
                    ? 'Sequência equilibrada para atravessar Orlando sem perder horas no trânsito.'
                    : `Roteiro sugerido para quem ama ${selectedVibeLabels.toLowerCase()}.`}
                </h3>
                <p className="text-sm text-[#355162] leading-relaxed">
                  Clique em qualquer dia para voar direto até aquela região no mapa real acima.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {itineraryWaUrl && (
                  <a
                    href={itineraryWaUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#092B40] text-white text-xs font-semibold hover:bg-[#124B68] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle size={15} />
                    Receber esse roteiro
                  </a>
                )}
                <Link
                  to="/planeje-sua-viagem?destino=Orlando&experiencia=Parques+e+entretenimento"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#092B40]/20 text-[#092B40] text-xs font-semibold hover:bg-[#F1F5F7] transition-colors whitespace-nowrap"
                >
                  Personalizar datas
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedVibes.join(',') || 'default'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
              >
                {itinerary.map((day) => {
                  const primaryZoneId = day.zoneIds[0];
                  const isFocused = primaryZoneId === activeZoneId;
                  return (
                    <button
                      key={`${day.dayLabel}-${day.title}`}
                      type="button"
                      onClick={() => focusZoneOnMap(primaryZoneId, true)}
                      className={`text-left rounded-2xl border p-5 flex flex-col justify-between gap-3 transition-all ${
                        isFocused
                          ? 'bg-[#FCFBF7] border-[#9A7A4A] shadow-md'
                          : 'bg-[#F7FAFB] border-[#092B40]/10 hover:bg-white hover:border-[#9A7A4A]/60 hover:shadow-md'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9A7A4A] tabular-nums">
                            <span
                              className="w-2.5 h-2.5 rounded-full"
                              style={{ backgroundColor: ATLAS_ZONE_INK[primaryZoneId] }}
                            />
                            {day.dayLabel}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#355162] tabular-nums">
                            <Navigation size={11} className="text-[#9A7A4A]" />
                            {ORLANDO_DRIVE_MATRIX[originId][primaryZoneId].time}
                          </span>
                        </div>
                        <p className="text-[11px] font-medium tracking-[0.06em] text-[#5B7586]">
                          {day.corridor}
                        </p>
                        <h4 className="font-display text-xl text-[#092B40] leading-snug">
                          {day.title}
                        </h4>
                        <p className="text-xs text-[#355162] leading-relaxed">
                          {day.focus}
                        </p>
                      </div>

                      <p className="text-[11px] text-[#092B40]/80 pt-3 border-t border-[#092B40]/10 leading-relaxed">
                        <strong className="font-semibold text-[#9A7A4A]">Dica: </strong>
                        {day.tip}
                      </p>
                    </button>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
