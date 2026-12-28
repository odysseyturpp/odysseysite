import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Users,
  Bus,
  ArrowUpRight,
  Compass,
} from 'lucide-react';
import { ExcursionItem } from '../types/odyssey';
import {
  buildMonthGrid,
  formatDateBR,
  formatMonthTitle,
  shiftMonth,
  toDateStr,
  WEEKDAY_LABELS,
} from '../utils/calendar';
import {
  ExcursionFilter,
  filterExcursions,
  formatBoardingLocation,
  formatDepartureCountLabel,
  formatExcursionPrice,
  formatExcursionTime,
  getAvailabilityToneClass,
} from '../utils/excursions';
import { buildWhatsappUrl } from '../utils/whatsapp';

interface ExcursionCalendarProps {
  excursions: ExcursionItem[];
  whatsappNumber?: string;
  vipGroupUrl?: string;
  compact?: boolean;
  showFilters?: boolean;
  variant?: 'light' | 'dark';
}

const FILTER_OPTIONS: { id: ExcursionFilter; label: string }[] = [
  { id: 'all', label: 'Todas' },
  { id: 'Disponível', label: 'Disponíveis' },
  { id: 'Últimas vagas', label: 'Últimas vagas' },
  { id: 'Lista de espera', label: 'Lista de espera' },
];

export const ExcursionCalendar: React.FC<ExcursionCalendarProps> = ({
  excursions,
  whatsappNumber,
  vipGroupUrl,
  compact = false,
  showFilters = false,
  variant = 'light',
}) => {
  const isDark = variant === 'dark';
  const today = new Date();
  const todayStr = toDateStr(today.getFullYear(), today.getMonth(), today.getDate());

  const [view, setView] = useState({
    year: today.getFullYear(),
    monthIndex: today.getMonth(),
  });
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);
  const [availabilityFilter, setAvailabilityFilter] = useState<ExcursionFilter>('all');

  const filteredExcursions = useMemo(
    () => filterExcursions(excursions, availabilityFilter),
    [excursions, availabilityFilter],
  );

  const excursionsByDate = useMemo(() => {
    const map = new Map<string, ExcursionItem[]>();
    for (const exc of filteredExcursions) {
      const list = map.get(exc.date) || [];
      list.push(exc);
      map.set(exc.date, list);
    }
    return map;
  }, [filteredExcursions]);

  const monthExcursions = useMemo(() => {
    const prefix = `${view.year}-${String(view.monthIndex + 1).padStart(2, '0')}-`;
    return filteredExcursions
      .filter((e) => e.date.startsWith(prefix))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [filteredExcursions, view]);

  const upcomingExcursions = useMemo(
    () => filteredExcursions.filter((e) => e.date >= todayStr).slice(0, 6),
    [filteredExcursions, todayStr],
  );

  const grid = useMemo(
    () => buildMonthGrid(view.year, view.monthIndex),
    [view.year, view.monthIndex],
  );

  const selectedItems = excursionsByDate.get(selectedDate) || [];
  const displayedItems =
    selectedItems.length > 0
      ? selectedItems
      : monthExcursions.length > 0
      ? monthExcursions
      : upcomingExcursions;

  const isShowingUpcomingFallback =
    selectedItems.length === 0 &&
    monthExcursions.length === 0 &&
    upcomingExcursions.length > 0;

  const handlePrev = () => setView((prev) => shiftMonth(prev.year, prev.monthIndex, -1));
  const handleNext = () => setView((prev) => shiftMonth(prev.year, prev.monthIndex, 1));
  const handleJumpToday = () => {
    setView({ year: today.getFullYear(), monthIndex: today.getMonth() });
    setSelectedDate(todayStr);
  };

  const handleJumpNextDeparture = () => {
    const next = filteredExcursions.find((e) => e.date >= todayStr);
    if (!next) return;
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(next.date);
    if (!match) return;
    setView({ year: Number(match[1]), monthIndex: Number(match[2]) - 1 });
    setSelectedDate(next.date);
  };

  return (
    <div className="space-y-8">
      {showFilters && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#092B40]/12">
          <div
            role="tablist"
            aria-label="Filtrar excursões por disponibilidade"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3F5F7] rounded-lg w-fit"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = availabilityFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setAvailabilityFilter(opt.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors min-h-[36px] ${
                    active
                      ? 'bg-[#092B40] text-white'
                      : 'text-[#092B40]/75 hover:text-[#092B40]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <button
              type="button"
              onClick={handleJumpToday}
              className="text-[#092B40]/75 hover:text-[#092B40] font-medium underline underline-offset-4 decoration-[#092B40]/25 hover:decoration-[#092B40] whitespace-nowrap"
            >
              Ir para hoje
            </button>
            {upcomingExcursions.length > 0 && (
              <button
                type="button"
                onClick={handleJumpNextDeparture}
                className="text-[#124B68] hover:text-[#092B40] font-medium underline underline-offset-4 decoration-[#124B68]/35 whitespace-nowrap"
              >
                Próxima saída ({formatDateBR(upcomingExcursions[0].date)})
              </button>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Monthly grid */}
        <div
          className={`lg:col-span-6 xl:col-span-6 p-5 sm:p-8 border ${
            isDark
              ? 'bg-white/[0.045] border-white/12 rounded-3xl backdrop-blur-md'
              : 'bg-[#F8F9FA] border-[#092B40]/12'
          }`}
        >
          <div
            className={`flex items-center justify-between gap-4 mb-6 pb-4 border-b ${
              isDark ? 'border-white/12' : 'border-[#092B40]/10'
            }`}
          >
            <div>
              <p
                className={`text-[11px] font-medium tracking-[0.14em] uppercase mb-1 ${
                  isDark ? 'text-[#B99A69]' : 'text-[#788993]'
                }`}
              >
                Calendário mensal
              </p>
              <h3
                className={`font-display text-2xl sm:text-3xl ${
                  isDark ? 'text-white' : 'text-[#092B40]'
                }`}
              >
                {formatMonthTitle(view.year, view.monthIndex)}
              </h3>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Mês anterior"
                className={`w-10 h-10 rounded-full flex items-center justify-center border transition-colors ${
                  isDark
                    ? 'border-white/20 text-white hover:bg-[#B99A69] hover:border-[#B99A69] hover:text-[#092B40]'
                    : 'border-[#092B40]/18 text-[#092B40] hover:bg-[#092B40] hover:text-white'
                }`}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Próximo mês"
                className={`w-10 h-10 rounded-full flex items-center justify-center border transition-colors ${
                  isDark
                    ? 'border-white/20 text-white hover:bg-[#B99A69] hover:border-[#B99A69] hover:text-[#092B40]'
                    : 'border-[#092B40]/18 text-[#092B40] hover:bg-[#092B40] hover:text-white'
                }`}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-2 text-center">
            {WEEKDAY_LABELS.map((label) => (
              <div
                key={label}
                className={`text-[11px] font-medium tracking-wider uppercase py-2 ${
                  isDark ? 'text-[#DCE8ED]/65' : 'text-[#788993]'
                }`}
              >
                {label}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1 sm:gap-1.5" role="grid" aria-label="Calendário de excursões">
            {grid.map((cell) => {
              const count = excursionsByDate.get(cell.dateStr)?.length || 0;
              const isSelected = cell.dateStr === selectedDate;
              const isToday = cell.dateStr === todayStr;

              const cellClass = isDark
                ? !cell.inCurrentMonth
                  ? 'text-white/25 border-transparent bg-transparent'
                  : isSelected
                  ? 'bg-[#B99A69] text-[#092B40] font-semibold border-[#B99A69]'
                  : count > 0
                  ? 'bg-[#246783]/60 text-white font-semibold border-[#B99A69]/60 hover:bg-[#246783]'
                  : isToday
                  ? 'bg-white/[0.08] text-white border-[#B99A69]/50'
                  : 'bg-white/[0.04] text-[#DCE8ED] border-white/8 hover:border-white/30'
                : !cell.inCurrentMonth
                ? 'text-[#788993]/40 border-transparent bg-transparent'
                : isSelected
                ? 'bg-[#092B40] text-white border-[#092B40]'
                : count > 0
                ? 'bg-[#E6EFF3] text-[#092B40] font-semibold border-[#246783]/45 hover:bg-[#124B68] hover:text-white'
                : isToday
                ? 'bg-white text-[#092B40] font-semibold border-[#B99A69]'
                : 'bg-white text-[#17232B] border-[#092B40]/10 hover:border-[#246783]/45';

              return (
                <button
                  key={cell.dateStr}
                  type="button"
                  onClick={() => setSelectedDate(cell.dateStr)}
                  aria-label={`${formatDateBR(cell.dateStr)}${isToday ? ' (hoje)' : ''}${count > 0 ? `, ${count} saída(s)` : ', sem saídas cadastradas'}`}
                  aria-pressed={isSelected}
                  className={`relative h-11 sm:h-14 ${isDark ? 'rounded-xl' : ''} flex flex-col items-center justify-center text-[13px] sm:text-sm tabular-nums transition-colors border ${cellClass}`}
                >
                  <span>{cell.day}</span>
                  {count > 0 && (
                    <span
                      className={`mt-0.5 text-[10px] font-medium leading-none ${
                        isSelected
                          ? isDark
                            ? 'text-[#092B40]'
                            : 'text-[#E6C98F]'
                          : isDark
                          ? 'text-[#B99A69]'
                          : 'text-[#124B68]'
                      }`}
                    >
                      {count} {count === 1 ? 'saída' : 'saídas'}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div
            className={`mt-6 pt-4 border-t flex flex-wrap items-center gap-x-5 gap-y-2 text-xs ${
              isDark
                ? 'border-white/10 text-[#DCE8ED]/65'
                : 'border-[#092B40]/10 text-[#788993]'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`w-3 h-3 border ${
                  isDark
                    ? 'bg-[#246783]/60 border-[#B99A69]/60'
                    : 'bg-[#E6EFF3] border-[#246783]/45'
                }`}
              />
              Saída confirmada
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`w-3 h-3 border ${
                  isDark
                    ? 'bg-white/[0.08] border-[#B99A69]/60'
                    : 'bg-white border-[#B99A69]'
                }`}
              />
              Data de hoje
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`w-3 h-3 ${isDark ? 'bg-[#B99A69]' : 'bg-[#092B40]'}`}
              />
              Dia selecionado
            </span>
          </div>
        </div>

        {/* Selected date / monthly departures ledger */}
        <div className="lg:col-span-6 xl:col-span-6 space-y-6">
          <div
            className={`pb-5 border-b ${
              isDark ? 'border-white/12' : 'border-[#092B40]/15'
            }`}
          >
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#B99A69] mb-2">
              {selectedItems.length > 0
                ? `Saídas em ${formatDateBR(selectedDate)}`
                : isShowingUpcomingFallback
                ? 'Próximas datas confirmadas'
                : `Programação de ${formatMonthTitle(view.year, view.monthIndex)}`}
            </p>
            <h4
              className={`font-display text-2xl sm:text-3xl ${
                isDark ? 'text-white' : 'text-[#092B40]'
              }`}
            >
              {selectedItems.length > 0
                ? formatDepartureCountLabel(selectedItems.length)
                : isShowingUpcomingFallback
                ? formatDepartureCountLabel(upcomingExcursions.length)
                : formatDepartureCountLabel(monthExcursions.length)}
            </h4>
          </div>

          {displayedItems.length === 0 ? (
            <div
              className={`py-8 px-6 sm:px-8 border space-y-5 ${
                isDark
                  ? 'border-white/12 bg-white/[0.03]'
                  : 'border-[#092B40]/10 bg-[#F8F9FA]'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <CalendarIcon
                  size={20}
                  className={`shrink-0 mt-0.5 ${isDark ? 'text-[#B99A69]' : 'text-[#124B68]'}`}
                />
                <div className="space-y-2">
                  <p
                    className={`font-display text-xl ${
                      isDark ? 'text-white' : 'text-[#092B40]'
                    }`}
                  >
                    Agenda em curadoria para este mês
                  </p>
                  <p
                    className={`text-sm leading-relaxed ${
                      isDark ? 'text-[#DCE8ED]/80' : 'text-[#4E616D]'
                    }`}
                  >
                    Novas saídas presenciais com horários, pontos de embarque e
                    valores reais são publicadas pela equipe Odyssey Tur assim que
                    os grupos são abertos. Cadastre seu interesse para receber o
                    aviso em primeira mão.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4 pt-2">
                <Link
                  to="/planeje-sua-viagem?experiencia=Excurs%C3%B5es"
                  className={`inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold transition-colors whitespace-nowrap ${
                    isDark
                      ? 'bg-[#B99A69] text-[#092B40] hover:bg-white rounded-full'
                      : 'bg-[#092B40] text-white hover:bg-[#124B68]'
                  }`}
                >
                  Avisar sobre próximas saídas
                  <ArrowUpRight size={15} />
                </Link>
                {vipGroupUrl && !compact && (
                  <a
                    href={vipGroupUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-3 text-sm font-medium text-[#124B68] border-b border-[#124B68]/35 hover:border-[#092B40] hover:text-[#092B40] whitespace-nowrap"
                  >
                    Entrar no Grupo VIP
                  </a>
                )}
                {compact && (
                  <Link
                    to="/excursoes"
                    className={`inline-flex items-center justify-center py-3 text-sm font-medium border-b transition-colors whitespace-nowrap ${
                      isDark
                        ? 'text-white border-white/35 hover:border-[#B99A69] hover:text-[#B99A69]'
                        : 'text-[#124B68] border-[#124B68]/40 hover:border-[#092B40] hover:text-[#092B40]'
                    }`}
                  >
                    Abrir página de excursões
                  </Link>
                )}
              </div>
            </div>
          ) : (
            <div className={`divide-y ${isDark ? 'divide-white/12' : 'divide-[#092B40]/12'}`}>
              {displayedItems.map((exc) => {
                const waUrl = buildWhatsappUrl(
                  whatsappNumber,
                  `Olá! Gostaria de informações sobre a excursão "${exc.title}" (${formatDateBR(exc.date)}).`,
                );
                const availabilityCls = getAvailabilityToneClass(exc.availability, isDark);
                const formattedPrice = formatExcursionPrice(exc.priceText);
                const formattedTime = formatExcursionTime(exc.time);
                const formattedBoarding = formatBoardingLocation(exc.boardingLocation);

                return (
                  <article key={exc.id} className="py-7 first:pt-0 space-y-4">
                    <div
                      className={`grid grid-cols-1 ${
                        exc.coverImage && !compact ? 'sm:grid-cols-12 gap-5 items-start' : 'gap-3'
                      }`}
                    >
                      {exc.coverImage && !compact && (
                        <div className="sm:col-span-4 aspect-[4/3] bg-[#E6EFF3] overflow-hidden relative">
                          <img
                            src={exc.coverImage}
                            alt={exc.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                          <div className="absolute inset-0 -z-10 flex items-center justify-center text-[#124B68]/40">
                            <Compass size={26} />
                          </div>
                        </div>
                      )}

                      <div className={exc.coverImage && !compact ? 'sm:col-span-8 space-y-3' : 'space-y-3'}>
                        <div
                          className={`flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-xs tabular-nums ${
                            isDark ? 'text-[#DCE8ED]/70' : 'text-[#60737E]'
                          }`}
                        >
                          <span>
                            {formatDateBR(exc.date)}
                            <span aria-hidden="true"> · </span>
                            {exc.destination}
                          </span>
                          <span className={`font-semibold ${availabilityCls}`}>
                            {exc.availability}
                          </span>
                        </div>

                        <h5
                          className={`font-display text-2xl leading-tight ${
                            isDark ? 'text-white' : 'text-[#092B40]'
                          }`}
                        >
                          {exc.title}
                        </h5>

                        {exc.description && (
                          <p
                            className={`text-sm leading-relaxed ${
                              isDark ? 'text-[#DCE8ED]/80' : 'text-[#394A54]'
                            }`}
                          >
                            {exc.description}
                          </p>
                        )}
                      </div>
                    </div>

                    {(formattedTime || formattedBoarding || exc.agePolicy || exc.transportInfo) && (
                      <dl
                        className={`grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 pt-4 border-t ${
                          isDark
                            ? 'border-white/10 text-[#DCE8ED]'
                            : 'border-[#092B40]/10 text-[#17232B]'
                        }`}
                      >
                        {formattedTime && (
                          <div className="flex items-start gap-2.5">
                            <Clock
                              size={15}
                              className={`shrink-0 mt-0.5 ${isDark ? 'text-[#B99A69]' : 'text-[#124B68]'}`}
                            />
                            <div className="space-y-0.5">
                              <dt
                                className={`text-[10px] font-semibold uppercase tracking-[0.12em] ${
                                  isDark ? 'text-[#DCE8ED]/55' : 'text-[#60737E]'
                                }`}
                              >
                                Horário de saída
                              </dt>
                              <dd className="text-[13px] font-medium tabular-nums">
                                {formattedTime}
                              </dd>
                            </div>
                          </div>
                        )}
                        {formattedBoarding && (
                          <div className="flex items-start gap-2.5">
                            <MapPin
                              size={15}
                              className={`shrink-0 mt-0.5 ${isDark ? 'text-[#B99A69]' : 'text-[#124B68]'}`}
                            />
                            <div className="space-y-0.5">
                              <dt
                                className={`text-[10px] font-semibold uppercase tracking-[0.12em] ${
                                  isDark ? 'text-[#DCE8ED]/55' : 'text-[#60737E]'
                                }`}
                              >
                                Local de embarque
                              </dt>
                              <dd className="text-[13px] font-medium leading-snug">
                                {formattedBoarding}
                              </dd>
                            </div>
                          </div>
                        )}
                        {exc.agePolicy && (
                          <div className="flex items-start gap-2.5">
                            <Users
                              size={15}
                              className={`shrink-0 mt-0.5 ${isDark ? 'text-[#B99A69]' : 'text-[#124B68]'}`}
                            />
                            <div className="space-y-0.5">
                              <dt
                                className={`text-[10px] font-semibold uppercase tracking-[0.12em] ${
                                  isDark ? 'text-[#DCE8ED]/55' : 'text-[#60737E]'
                                }`}
                              >
                                Política etária
                              </dt>
                              <dd className="text-[13px] font-medium leading-snug">
                                {exc.agePolicy}
                              </dd>
                            </div>
                          </div>
                        )}
                        {exc.transportInfo && (
                          <div className="flex items-start gap-2.5">
                            <Bus
                              size={15}
                              className={`shrink-0 mt-0.5 ${isDark ? 'text-[#B99A69]' : 'text-[#124B68]'}`}
                            />
                            <div className="space-y-0.5">
                              <dt
                                className={`text-[10px] font-semibold uppercase tracking-[0.12em] ${
                                  isDark ? 'text-[#DCE8ED]/55' : 'text-[#60737E]'
                                }`}
                              >
                                Transporte
                              </dt>
                              <dd className="text-[13px] font-medium leading-snug">
                                {exc.transportInfo}
                              </dd>
                            </div>
                          </div>
                        )}
                      </dl>
                    )}

                    <div
                      className={`pt-4 border-t flex flex-col sm:flex-row sm:items-end justify-between gap-4 ${
                        isDark ? 'border-white/10' : 'border-[#092B40]/10'
                      }`}
                    >
                      {formattedPrice ? (
                        <div className="space-y-0.5">
                          <span
                            className={`block text-[10px] font-semibold uppercase tracking-[0.12em] ${
                              isDark ? 'text-[#B99A69]' : 'text-[#60737E]'
                            }`}
                          >
                            Valor
                          </span>
                          <div className="flex items-baseline gap-1.5">
                            <span
                              className={`text-xl font-semibold tabular-nums tracking-tight ${
                                isDark ? 'text-white' : 'text-[#092B40]'
                              }`}
                            >
                              {formattedPrice.amount}
                            </span>
                            {formattedPrice.unitLabel && (
                              <span
                                className={`text-xs ${
                                  isDark ? 'text-[#DCE8ED]/70' : 'text-[#60737E]'
                                }`}
                              >
                                {formattedPrice.unitLabel}
                              </span>
                            )}
                          </div>
                        </div>
                      ) : (
                        <span
                          className={`text-xs ${
                            isDark ? 'text-[#DCE8ED]/65' : 'text-[#60737E]'
                          }`}
                        >
                          Valor sob consulta com a equipe
                        </span>
                      )}

                      {waUrl ? (
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noreferrer"
                          className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                            isDark
                              ? 'rounded-full bg-[#25D366] text-white hover:bg-[#1FB858]'
                              : 'bg-[#092B40] text-white hover:bg-[#124B68]'
                          }`}
                        >
                          Reservar pelo WhatsApp
                          <ArrowUpRight size={14} />
                        </a>
                      ) : (
                        <Link
                          to={`/planeje-sua-viagem?destino=${encodeURIComponent(exc.destination)}&experiencia=Excurs%C3%B5es`}
                          className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                            isDark
                              ? 'rounded-full bg-[#B99A69] text-[#092B40] hover:bg-white'
                              : 'bg-[#092B40] text-white hover:bg-[#124B68]'
                          }`}
                        >
                          Solicitar informações
                          <ArrowUpRight size={14} />
                        </Link>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
