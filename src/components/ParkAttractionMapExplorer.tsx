import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Flame,
  Footprints,
  Layers,
  Map as MapIcon,
  Maximize2,
  Minus,
  Plus,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  ATTRACTION_CATEGORY_META,
  AttractionCategory,
  PARK_ATTRACTION_MAPS,
  ParkMapId,
} from '../data/orlandoMapData';
import {
  MapBaseLayer,
  PARK_REAL_MAP_META,
  PUBLIC_TILE_LAYERS,
} from '../data/orlandoRealCoords';

interface ParkAttractionMapExplorerProps {
  selectedParkId: ParkMapId;
  onChangeParkId: (id: ParkMapId) => void;
}

type AttractionFilter = 'todas' | 'imperdiveis' | AttractionCategory;

const FILTER_OPTIONS: Array<{ id: AttractionFilter; label: string }> = [
  { id: 'todas', label: 'Todas' },
  { id: 'imperdiveis', label: 'Imperdíveis' },
  { id: 'radical', label: 'Radicais' },
  { id: 'familia', label: 'Família' },
  { id: 'show', label: 'Shows' },
  { id: 'imersivo', label: 'Imersivos' },
  { id: 'gastronomia', label: 'Gastronomia' },
];

const GUIDE_CAT_INK: Record<AttractionCategory, string> = {
  radical: '#C24D2C',
  imersivo: '#6B3F9B',
  show: '#B6861E',
  familia: '#1F6F96',
  gastronomia: '#2C7A52',
};

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export const ParkAttractionMapExplorer: React.FC<ParkAttractionMapExplorerProps> = ({
  selectedParkId,
  onChangeParkId,
}) => {
  const [groupFilter, setGroupFilter] = useState<
    'Todos' | 'Disney' | 'Universal' | 'Outros em Orlando'
  >('Todos');
  const [categoryFilter, setCategoryFilter] = useState<AttractionFilter>('todas');
  const [activePinNumber, setActivePinNumber] = useState<number>(1);
  const [showWalkingLoop, setShowWalkingLoop] = useState(true);
  const [baseLayer, setBaseLayer] = useState<MapBaseLayer>('street');

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersGroupRef = useRef<L.LayerGroup | null>(null);
  const pathGroupRef = useRef<L.LayerGroup | null>(null);

  const park = useMemo(
    () =>
      PARK_ATTRACTION_MAPS.find((p) => p.id === selectedParkId) ||
      PARK_ATTRACTION_MAPS[0],
    [selectedParkId],
  );

  const parkMeta = PARK_REAL_MAP_META[park.id];

  // Reset filter & active pin on park switch
  useEffect(() => {
    setCategoryFilter('todas');
    setActivePinNumber(park.attractions[0]?.number || 1);
  }, [park.id]);

  useEffect(() => {
    if (groupFilter !== 'Todos' && park.group !== groupFilter) {
      setGroupFilter('Todos');
    }
  }, [park.group]);

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: parkMeta.center,
      zoom: parkMeta.zoom,
      zoomControl: false,
      scrollWheelZoom: false,
      attributionControl: true,
      zoomSnap: 0.25,
      zoomDelta: 0.5,
      minZoom: 13,
      maxZoom: 19,
    });

    const layerCfg = PUBLIC_TILE_LAYERS.street;
    tileLayerRef.current = L.tileLayer(layerCfg.url, {
      attribution: layerCfg.attribution,
      maxZoom: layerCfg.maxZoom,
    }).addTo(map);

    pathGroupRef.current = L.layerGroup().addTo(map);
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
      pathGroupRef.current = null;
    };
  }, []);

  // Swap public OpenStreetMap <-> Esri Satellite aerial layer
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

  // Smoothly fit the real park attractions whenever switching parks
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    map.invalidateSize({ animate: false });
    const pts = park.attractions
      .map((a) => parkMeta.attractionCoords[a.number])
      .filter((p): p is [number, number] => Array.isArray(p));
    const pad = map.getSize().x < 500 ? 32 : 46;
    if (pts.length >= 2) {
      const bounds = L.latLngBounds(pts);
      map.fitBounds(bounds, { padding: [pad, pad], maxZoom: parkMeta.zoom + 0.5 });
    } else {
      map.setView(parkMeta.center, parkMeta.zoom);
    }
  }, [park.id]);

  const matchesFilter = (item: (typeof park.attractions)[number]) => {
    if (categoryFilter === 'todas') return true;
    if (categoryFilter === 'imperdiveis') return item.mustDo;
    return item.category === categoryFilter;
  };

  // Draw numbered GPS pins & optional walking-order path on the real park map
  useEffect(() => {
    const markersGroup = markersGroupRef.current;
    const pathGroup = pathGroupRef.current;
    if (!markersGroup || !pathGroup) return;

    markersGroup.clearLayers();
    pathGroup.clearLayers();

    const orderedCoords = [...park.attractions]
      .sort((a, b) => a.number - b.number)
      .map((a) => parkMeta.attractionCoords[a.number])
      .filter((p): p is [number, number] => Array.isArray(p));

    if (showWalkingLoop && orderedCoords.length >= 2) {
      L.polyline(orderedCoords, {
        color: '#FFFDF8',
        weight: 6,
        opacity: 0.9,
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(pathGroup);

      L.polyline(orderedCoords, {
        color: '#9A7A4A',
        weight: 3,
        opacity: 0.95,
        dashArray: '7 6',
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(pathGroup);
    }

    park.attractions.forEach((attr) => {
      const coords = parkMeta.attractionCoords[attr.number];
      if (!coords) return;
      const active = attr.number === activePinNumber;
      const matched = matchesFilter(attr);
      const catInk = GUIDE_CAT_INK[attr.category];
      const bg = active ? '#1B2D3A' : catInk;
      const size = active ? 34 : 28;
      const opacity = matched ? 1 : 0.3;
      const ring = active
        ? `0 0 0 3px #FFFDF8, 0 0 0 5px ${catInk}, 0 6px 14px rgba(0,0,0,0.42)`
        : '0 2px 8px rgba(0,0,0,0.34)';

      const icon = L.divIcon({
        className: 'odyssey-div-pin',
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
        html: `<div style="width:${size}px;height:${size}px;border-radius:9999px;background:${bg};border:2.5px solid #FFFDF8;color:#FFFDF8;font-size:${active ? 13 : 11}px;font-weight:800;display:flex;align-items:center;justify-content:center;opacity:${opacity};box-shadow:${ring};font-variant-numeric:tabular-nums;">${attr.number}</div>`,
      });

      const marker = L.marker(coords, {
        icon,
        zIndexOffset: active ? 900 : matched ? 400 : 100,
        title: `${attr.number}. ${attr.name}`,
      });

      marker.bindTooltip(
        `<span style="font-weight:700;color:#1B2D3A;">${attr.number}. ${escapeHtml(attr.name)}</span><br/><span style="font-size:10px;color:#5A6A74;">${escapeHtml(attr.land)}</span>`,
        { direction: 'top', offset: [0, -14] },
      );

      marker.on('click', () => {
        setActivePinNumber(attr.number);
      });
      marker.addTo(markersGroup);
    });
  }, [park.id, activePinNumber, categoryFilter, showWalkingLoop]);

  const focusPin = (pinNumber: number) => {
    setActivePinNumber(pinNumber);
    const coords = parkMeta.attractionCoords[pinNumber];
    if (coords && mapInstanceRef.current) {
      mapInstanceRef.current.flyTo(coords, Math.max(mapInstanceRef.current.getZoom(), 17), {
        duration: 0.65,
      });
    }
  };

  const handleFitPark = () => {
    const map = mapInstanceRef.current;
    if (!map) return;
    map.invalidateSize({ animate: false });
    const pts = park.attractions
      .map((a) => parkMeta.attractionCoords[a.number])
      .filter((p): p is [number, number] => Array.isArray(p));
    const pad = map.getSize().x < 500 ? 32 : 46;
    if (pts.length >= 2) {
      map.fitBounds(L.latLngBounds(pts), { padding: [pad, pad], maxZoom: parkMeta.zoom + 0.5 });
    } else {
      map.setView(parkMeta.center, parkMeta.zoom);
    }
  };

  const visibleParkTabs = useMemo(() => {
    if (groupFilter === 'Todos') return PARK_ATTRACTION_MAPS;
    return PARK_ATTRACTION_MAPS.filter((p) => p.group === groupFilter);
  }, [groupFilter]);

  const activeAttraction =
    park.attractions.find((a) => a.number === activePinNumber) ||
    park.attractions[0];

  const activeIdx = park.attractions.findIndex((a) => a.number === activePinNumber);
  const goPrevPin = () => {
    const prevIdx = (activeIdx - 1 + park.attractions.length) % park.attractions.length;
    focusPin(park.attractions[prevIdx].number);
  };
  const goNextPin = () => {
    const nextIdx = (activeIdx + 1) % park.attractions.length;
    focusPin(park.attractions[nextIdx].number);
  };

  return (
    <section id="mapa-atracoes-parques" className="relative py-20 lg:py-24 scroll-mt-24">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-8">
        {/* Heading + Group switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#DFC18C]">
              Mapas reais dos parques · OpenStreetMap &amp; Satélite
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.1]">
              Caminhos, lagos e atrações reais de cada parque.
            </h2>
            <p className="text-sm sm:text-base text-[#DCE8ED]/80 leading-relaxed max-w-xl">
              Alterne entre o mapa público detalhado e imagem aérea de satélite, dê zoom
              até cada atração e trace a ordem ideal para aproveitar o dia.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar grupo de parques"
            className="flex items-center gap-1 p-1 rounded-full bg-white/[0.06] border border-white/12 overflow-x-auto no-scrollbar shrink-0"
          >
            {(['Todos', 'Disney', 'Universal', 'Outros em Orlando'] as const).map(
              (group) => (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={groupFilter === group}
                  onClick={() => setGroupFilter(group)}
                  className={`px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    groupFilter === group
                      ? 'bg-[#B99A69] text-[#092B40]'
                      : 'text-[#DCE8ED]/80 hover:text-white'
                  }`}
                >
                  {group}
                </button>
              ),
            )}
          </div>
        </div>

        {/* Park Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 -mx-6 px-6 lg:mx-0 lg:px-0">
          {visibleParkTabs.map((item) => {
            const active = item.id === park.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => onChangeParkId(item.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold border whitespace-nowrap shrink-0 transition-all ${
                  active
                    ? 'bg-[#FCFBF7] text-[#1B2D3A] border-[#D4C8AE] shadow-lg'
                    : 'bg-white/[0.04] text-[#DCE8ED]/85 border-white/12 hover:bg-white/[0.1] hover:text-white'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: item.accent }}
                />
                {item.name}
              </button>
            );
          })}
        </div>

        {/* Main Real Park Map + Matching Cream Guide Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Real OpenStreetMap / Satellite Park Map */}
          <div className="lg:col-span-7 rounded-[28px] overflow-hidden border border-[#D4C8AE] bg-[#F6F2E8] shadow-2xl shadow-black/40 flex flex-col">
            {/* Inner controls bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 sm:px-4 py-2.5 border-b border-[#D8CCB3] bg-[#EFE8D8]">
              <div className="flex items-center gap-1 p-0.5 rounded-full bg-[#E3DAC6] border border-[#CCC0A6]">
                <button
                  type="button"
                  onClick={() => setBaseLayer('street')}
                  aria-pressed={baseLayer === 'street'}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors whitespace-nowrap ${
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
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors whitespace-nowrap ${
                    baseLayer === 'satellite'
                      ? 'bg-[#1B2D3A] text-white'
                      : 'text-[#394A56] hover:text-[#1B2D3A]'
                  }`}
                >
                  <Layers size={12} />
                  Satélite
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-pressed={showWalkingLoop}
                  onClick={() => setShowWalkingLoop((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border whitespace-nowrap shrink-0 transition-colors ${
                    showWalkingLoop
                      ? 'bg-[#9A7A4A] text-white border-[#9A7A4A]'
                      : 'bg-[#FFFDF8] text-[#1B2D3A] border-[#C7B99D] hover:border-[#9A7A4A]'
                  }`}
                >
                  <Footprints size={12} />
                  Ordem ideal
                </button>

                <a
                  href={parkMeta.officialMapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#FFFDF8] text-[#1B2D3A] border border-[#C7B99D] hover:border-[#1B2D3A] whitespace-nowrap shrink-0 transition-colors"
                >
                  <span className="hidden sm:inline">Site oficial</span>
                  <ExternalLink size={11} />
                </a>
              </div>
            </div>

            {/* Category filters row */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar px-3.5 sm:px-4 py-2 border-b border-[#DED3BC] bg-[#F5F0E4]">
              {FILTER_OPTIONS.map((opt) => {
                const active = categoryFilter === opt.id;
                const dotColor =
                  opt.id !== 'todas' && opt.id !== 'imperdiveis'
                    ? GUIDE_CAT_INK[opt.id]
                    : undefined;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategoryFilter(opt.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#1B2D3A] text-[#FFFDF8] border-[#1B2D3A]'
                        : 'bg-[#FFFDF8] text-[#2F414D] border-[#CFC2A8] hover:border-[#1B2D3A]'
                    }`}
                  >
                    {dotColor && (
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: active ? '#DFC18C' : dotColor }}
                      />
                    )}
                    {opt.id === 'imperdiveis' && <Star size={11} />}
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Real Public Leaflet Park Map */}
            <div className="relative odyssey-map-root w-full h-[360px] min-h-[360px] sm:h-[450px] sm:min-h-[450px] lg:h-[500px] lg:flex-1">
              <div ref={mapContainerRef} className="w-full h-full" />

              <div className="absolute top-3 right-3 z-[450] flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => mapInstanceRef.current?.zoomIn()}
                  aria-label="Aumentar zoom do parque"
                  className="w-8 h-8 rounded-lg bg-[#FFFDF8]/95 border border-[#C7B99D] text-[#1B2D3A] flex items-center justify-center shadow-md hover:bg-white transition-colors"
                >
                  <Plus size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => mapInstanceRef.current?.zoomOut()}
                  aria-label="Diminuir zoom do parque"
                  className="w-8 h-8 rounded-lg bg-[#FFFDF8]/95 border border-[#C7B99D] text-[#1B2D3A] flex items-center justify-center shadow-md hover:bg-white transition-colors"
                >
                  <Minus size={15} />
                </button>
                <button
                  type="button"
                  onClick={handleFitPark}
                  aria-label="Ver parque inteiro"
                  title="Ver parque inteiro"
                  className="w-8 h-8 rounded-lg bg-[#1B2D3A] text-[#FFFDF8] flex items-center justify-center shadow-md hover:bg-[#0D4260] transition-colors"
                >
                  <Maximize2 size={13} />
                </button>
              </div>
            </div>

            {/* Legend footer */}
            <div className="px-4 sm:px-5 py-2.5 border-t border-[#D8CCB3] bg-[#EFE8D8] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#3A4B56]">
              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
                {Object.entries(ATTRACTION_CATEGORY_META).map(([key, meta]) => (
                  <span key={key} className="inline-flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: GUIDE_CAT_INK[key as AttractionCategory] }}
                    />
                    {meta.label}
                  </span>
                ))}
              </div>
              <a
                href={parkMeta.officialMapUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#1B2D3A] font-semibold hover:text-[#9A7A4A] inline-flex items-center gap-1 transition-colors"
              >
                {parkMeta.officialLabel}
                <ExternalLink size={11} />
              </a>
            </div>
          </div>

          {/* Right: Matching Cream Guide Panel */}
          <div className="lg:col-span-5 rounded-[28px] overflow-hidden border border-[#D4C8AE] bg-[#FCFBF7] text-[#1B2D3A] shadow-2xl shadow-black/35 flex flex-col">
            <div className="relative h-36 sm:h-40 overflow-hidden bg-[#1B2D3A] shrink-0">
              <img
                src={park.image}
                alt={park.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#132533] via-[#132533]/65 to-[#132533]/15"
              />
              <div className="absolute bottom-3.5 left-5 right-5">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#DFC18C]">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: park.accent }}
                  />
                  {park.group} · {park.attractions.length} pontos reais
                </p>
                <h3 className="font-display text-2xl sm:text-3xl text-white leading-tight">
                  {park.name}
                </h3>
                <p className="text-xs text-[#DCE8ED]/90 mt-0.5 line-clamp-1">
                  {park.subtitle}
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-6 flex-1 flex flex-col gap-4">
              <AnimatePresence mode="wait">
                {activeAttraction && (
                  <motion.div
                    key={`${park.id}-${activeAttraction.number}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="rounded-2xl bg-[#F2ECE0] border border-[#DBD0B8] p-4 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="w-7 h-7 rounded-full text-xs font-extrabold text-white flex items-center justify-center shrink-0 tabular-nums"
                          style={{
                            backgroundColor: GUIDE_CAT_INK[activeAttraction.category],
                          }}
                        >
                          {activeAttraction.number}
                        </span>
                        <div className="min-w-0">
                          <h4 className="font-display text-lg sm:text-xl text-[#1B2D3A] leading-tight">
                            {activeAttraction.name}
                          </h4>
                          <p className="text-[11px] text-[#556672]">
                            {activeAttraction.land} ·{' '}
                            {ATTRACTION_CATEGORY_META[activeAttraction.category].label}
                          </p>
                        </div>
                      </div>
                      {activeAttraction.mustDo && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#9A7A4A] whitespace-nowrap shrink-0">
                          <Star size={12} fill="currentColor" />
                          Imperdível
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#3C4F5C] pt-1">
                      <span className="inline-flex items-center gap-1.5">
                        <Flame size={13} className="text-[#9A7A4A]" />
                        Emoção:
                        <span className="inline-flex gap-1 ml-0.5">
                          {[1, 2, 3, 4, 5].map((dot) => (
                            <span
                              key={dot}
                              className="w-2 h-2 rounded-full"
                              style={{
                                backgroundColor:
                                  dot <= activeAttraction.thrill
                                    ? GUIDE_CAT_INK[activeAttraction.category]
                                    : '#D5C9B0',
                              }}
                            />
                          ))}
                        </span>
                      </span>
                      <span className="text-[11px] font-semibold text-[#7A6136]">
                        {activeAttraction.waitHint}
                      </span>
                    </div>

                    <p className="text-xs text-[#2E404C] leading-relaxed pt-2 border-t border-[#D9CEB7]">
                      <Sparkles
                        size={12}
                        className="inline mr-1.5 text-[#9A7A4A] -mt-0.5"
                      />
                      {activeAttraction.tip}
                    </p>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#D9CEB7]">
                      <button
                        type="button"
                        onClick={goPrevPin}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold text-[#1B2D3A] hover:bg-[#E5DCC9] transition-colors"
                      >
                        <ChevronLeft size={13} />
                        Anterior
                      </button>
                      <span className="text-[11px] font-semibold text-[#6F6553] tabular-nums">
                        Parada {activeIdx + 1} de {park.attractions.length}
                      </span>
                      <button
                        type="button"
                        onClick={goNextPin}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold text-[#1B2D3A] hover:bg-[#E5DCC9] transition-colors"
                      >
                        Próxima
                        <ChevronRight size={13} />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-1 overflow-y-auto max-h-[250px] pr-1">
                {park.attractions.map((attr) => {
                  const matched = matchesFilter(attr);
                  const active = attr.number === activePinNumber;
                  const catInk = GUIDE_CAT_INK[attr.category];
                  return (
                    <button
                      key={`list-${park.id}-${attr.number}`}
                      type="button"
                      onClick={() => focusPin(attr.number)}
                      className={`w-full text-left flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl border transition-all ${
                        active
                          ? 'bg-[#1B2D3A] border-[#1B2D3A] text-white'
                          : matched
                          ? 'bg-transparent border-transparent text-[#243744] hover:bg-[#F2ECE0]'
                          : 'opacity-35 border-transparent text-[#5B6B76] hover:opacity-75'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="w-6 h-6 rounded-full text-[11px] font-extrabold text-white flex items-center justify-center shrink-0 tabular-nums"
                          style={{ backgroundColor: catInk }}
                        >
                          {attr.number}
                        </span>
                        <span className="text-xs sm:text-sm font-medium truncate">
                          {attr.name}
                        </span>
                      </span>
                      <span
                        className={`text-[10px] uppercase tracking-wider shrink-0 font-semibold ${
                          active ? 'text-[#DFC18C]' : 'text-[#847254]'
                        }`}
                      >
                        {ATTRACTION_CATEGORY_META[attr.category].label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
