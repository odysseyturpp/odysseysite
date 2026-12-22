import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, MapPin, Users, Bus } from 'lucide-react';
import { ExcursionItem } from '../types/odyssey';
import {
  buildMonthGrid,
  formatDateBR,
  formatMonthTitle,
  shiftMonth,
  toDateStr,
  WEEKDAY_LABELS,
} from '../utils/calendar';
import { buildWhatsappUrl } from '../utils/whatsapp';

interface ExcursionCalendarProps {
  excursions: ExcursionItem[];
  whatsappNumber?: string;
  compact?: boolean;
  variant?: 'light' | 'dark';
}

export const ExcursionCalendar: React.FC<ExcursionCalendarProps> = ({
  excursions,
  whatsappNumber,
  compact = false,
  variant = 'light',
}) => {
  const isDark = variant === 'dark';
  const today = new Date();
  const [view, setView] = useState({
    year: today.getFullYear(),
    monthIndex: today.getMonth(),
  });
  const [selectedDate, setSelectedDate] = useState<string>(
    toDateStr(today.getFullYear(), today.getMonth(), today.getDate()),
  );

  const excursionsByDate = useMemo(() => {
    const map = new Map<string, ExcursionItem[]>();
    for (const exc of excursions) {
      const list = map.get(exc.date) || [];
      list.push(exc);
      map.set(exc.date, list);
    }
    return map;
  }, [excursions]);

  const monthExcursions = useMemo(() => {
    const prefix = `${view.year}-${String(view.monthIndex + 1).padStart(2, '0')}-`;
    return excursions
      .filter((e) => e.date.startsWith(prefix))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [excursions, view]);

  const grid = useMemo(
    () => buildMonthGrid(view.year, view.monthIndex),
    [view.year, view.monthIndex],
  );

  const selectedItems = excursionsByDate.get(selectedDate) || [];
  const displayedItems = selectedItems.length > 0 ? selectedItems : monthExcursions;

  const handlePrev = () => setView((prev) => shiftMonth(prev.year, prev.monthIndex, -1));
  const handleNext = () => setView((prev) => shiftMonth(prev.year, prev.monthIndex, 1));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      {/* Monthly grid */}
      <div
        className={`lg:col-span-7 rounded-3xl p-4 sm:p-8 border ${
          isDark
            ? 'bg-white/[0.045] border-white/12 backdrop-blur-md'
            : 'bg-[#F5F7F8] border-[#092B40]/10'
        }`}
      >
        <div
          className={`flex items-center justify-between mb-6 pb-4 border-b ${
            isDark ? 'border-white/12' : 'border-[#092B40]/10'
          }`}
        >
          <h3 className={`font-display text-2xl ${isDark ? 'text-white' : 'text-[#092B40]'}`}>
            {formatMonthTitle(view.year, view.monthIndex)}
          </h3>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Mês anterior"
              className={`w-10 h-10 rounded-full flex items-center justify-center border transition-colors ${
                isDark
                  ? 'border-white/20 text-white hover:bg-[#B99A69] hover:border-[#B99A69] hover:text-[#092B40]'
                  : 'border-[#092B40]/15 text-[#092B40] hover:bg-[#092B40] hover:text-white'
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
                  : 'border-[#092B40]/15 text-[#092B40] hover:bg-[#092B40] hover:text-white'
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
              className={`text-xs font-medium py-2 ${
                isDark ? 'text-[#DCE8ED]/65' : 'text-[#788993]'
              }`}
            >
              {label}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1" role="grid" aria-label="Calendário de excursões">
          {grid.map((cell) => {
            const count = excursionsByDate.get(cell.dateStr)?.length || 0;
            const isSelected = cell.dateStr === selectedDate;
            const cellClass = isDark
              ? !cell.inCurrentMonth
                ? 'text-white/25 border-transparent bg-transparent'
                : isSelected
                ? 'bg-[#B99A69] text-[#092B40] font-semibold border-[#B99A69]'
                : count > 0
                ? 'bg-[#246783]/60 text-white font-semibold border-[#B99A69]/60 hover:bg-[#246783]'
                : 'bg-white/[0.04] text-[#DCE8ED] border-white/8 hover:border-white/30'
              : !cell.inCurrentMonth
              ? 'text-[#788993]/45 border-transparent bg-transparent'
              : isSelected
              ? 'bg-[#092B40] text-white border-[#092B40]'
              : count > 0
              ? 'bg-[#DCE8ED] text-[#092B40] font-semibold border-[#246783]/40 hover:bg-[#246783] hover:text-white'
              : 'bg-white text-[#17232B] border-[#092B40]/8 hover:border-[#246783]/40';
            return (
              <button
                key={cell.dateStr}
                type="button"
                onClick={() => setSelectedDate(cell.dateStr)}
                aria-label={`${formatDateBR(cell.dateStr)}${count > 0 ? `, ${count} saída(s)` : ', sem saídas cadastradas'}`}
                aria-pressed={isSelected}
                className={`relative h-11 sm:h-14 rounded-xl flex flex-col items-center justify-center text-[13px] sm:text-sm tabular-nums transition-colors border ${cellClass}`}
              >
                <span>{cell.day}</span>
                {count > 0 && (
                  <span
                    className={`mt-0.5 text-[10px] font-medium leading-none ${
                      isSelected
                        ? isDark
                          ? 'text-[#092B40]'
                          : 'text-[#B99A69]'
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

        <p className={`mt-5 text-xs ${isDark ? 'text-[#DCE8ED]/60' : 'text-[#788993]'}`}>
          {isDark
            ? 'Datas destacadas em azul médio possuem saídas confirmadas pela Odyssey Tur.'
            : 'Datas em destaque azul claro possuem saídas confirmadas e publicadas pela Odyssey Tur.'}
        </p>
      </div>

      {/* Selected date / monthly departures list */}
      <div className="lg:col-span-5 space-y-6">
        <div
          className={`pb-4 border-b ${
            isDark ? 'border-white/12' : 'border-[#092B40]/12'
          }`}
        >
          <p className="text-xs font-medium tracking-[0.12em] text-[#B99A69] mb-2">
            {selectedItems.length > 0
              ? `Saídas em ${formatDateBR(selectedDate)}`
              : `Programação de ${formatMonthTitle(view.year, view.monthIndex)}`}
          </p>
          <h4 className={`font-display text-2xl ${isDark ? 'text-white' : 'text-[#092B40]'}`}>
            {selectedItems.length > 0
              ? `${selectedItems.length} excursão(ões) selecionada(s)`
              : monthExcursions.length > 0
              ? `${monthExcursions.length} saída(s) neste mês`
              : 'Nenhuma saída cadastrada para este período'}
          </h4>
        </div>

        {displayedItems.length === 0 ? (
          <div className="py-6 space-y-5">
            <div
              className={`flex items-start gap-3 text-sm leading-relaxed ${
                isDark ? 'text-[#DCE8ED]/80' : 'text-[#788993]'
              }`}
            >
              <CalendarIcon
                size={18}
                className={`shrink-0 mt-0.5 ${isDark ? 'text-[#B99A69]' : 'text-[#124B68]'}`}
              />
              <p>
                As novas datas, horários, pontos de embarque e valores de excursões
                são publicados diretamente pela equipe Odyssey Tur assim que as
                saídas são abertas.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/planeje-sua-viagem"
                className={`inline-flex items-center px-6 py-3 rounded-full text-sm font-semibold transition-colors ${
                  isDark
                    ? 'bg-[#B99A69] text-[#092B40] hover:bg-white'
                    : 'bg-[#092B40] text-white hover:bg-[#124B68]'
                }`}
              >
                Consultar próximas saídas
              </Link>
              {compact && (
                <Link
                  to="/excursoes"
                  className={`inline-flex items-center py-3 text-sm font-medium border-b transition-colors ${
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
          <div className={`divide-y ${isDark ? 'divide-white/12' : 'divide-[#092B40]/10'}`}>
            {displayedItems.map((exc) => {
              const waUrl = buildWhatsappUrl(
                whatsappNumber,
                `Olá! Gostaria de informações sobre a excursão "${exc.title}" (${formatDateBR(exc.date)}).`,
              );
              return (
                <article key={exc.id} className="py-6 first:pt-0 space-y-3">
                  <div
                    className={`flex items-baseline justify-between gap-4 text-xs tabular-nums ${
                      isDark ? 'text-[#DCE8ED]/70' : 'text-[#788993]'
                    }`}
                  >
                    <span>
                      {formatDateBR(exc.date)} · {exc.destination}
                    </span>
                    <span className={`font-medium ${isDark ? 'text-[#B99A69]' : 'text-[#124B68]'}`}>
                      {exc.availability}
                    </span>
                  </div>
                  <h5 className={`font-display text-xl ${isDark ? 'text-white' : 'text-[#092B40]'}`}>
                    {exc.title}
                  </h5>
                  {exc.description && (
                    <p
                      className={`text-sm leading-relaxed ${
                        isDark ? 'text-[#DCE8ED]/80' : 'text-[#17232B]/80'
                      }`}
                    >
                      {exc.description}
                    </p>
                  )}
                  <dl
                    className={`grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs pt-1 ${
                      isDark ? 'text-[#DCE8ED]/75' : 'text-[#788993]'
                    }`}
                  >
                    {exc.time && (
                      <div className="flex items-center gap-2">
                        <Clock size={14} className={isDark ? 'text-[#B99A69] shrink-0' : 'text-[#246783] shrink-0'} />
                        <dd>{exc.time}</dd>
                      </div>
                    )}
                    {exc.boardingLocation && (
                      <div className="flex items-center gap-2">
                        <MapPin size={14} className={isDark ? 'text-[#B99A69] shrink-0' : 'text-[#246783] shrink-0'} />
                        <dd>{exc.boardingLocation}</dd>
                      </div>
                    )}
                    {exc.agePolicy && (
                      <div className="flex items-center gap-2">
                        <Users size={14} className={isDark ? 'text-[#B99A69] shrink-0' : 'text-[#246783] shrink-0'} />
                        <dd>{exc.agePolicy}</dd>
                      </div>
                    )}
                    {exc.transportInfo && (
                      <div className="flex items-center gap-2">
                        <Bus size={14} className={isDark ? 'text-[#B99A69] shrink-0' : 'text-[#246783] shrink-0'} />
                        <dd>{exc.transportInfo}</dd>
                      </div>
                    )}
                  </dl>
                  <div className="pt-3 flex flex-wrap items-center justify-between gap-4">
                    {exc.priceText ? (
                      <span
                        className={`text-sm font-semibold tabular-nums ${
                          isDark ? 'text-white' : 'text-[#092B40]'
                        }`}
                      >
                        {exc.priceText}
                      </span>
                    ) : (
                      <span className={`text-xs ${isDark ? 'text-[#DCE8ED]/65' : 'text-[#788993]'}`}>
                        Valor sob consulta
                      </span>
                    )}
                    {waUrl ? (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center px-5 py-2.5 rounded-full bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1FB858] transition-colors"
                      >
                        Reservar pelo WhatsApp
                      </a>
                    ) : (
                      <Link
                        to={`/planeje-sua-viagem?destino=${encodeURIComponent(exc.destination)}&experiencia=Excursões`}
                        className={`inline-flex items-center px-5 py-2.5 rounded-full text-xs font-semibold transition-colors ${
                          isDark
                            ? 'bg-[#B99A69] text-[#092B40] hover:bg-white'
                            : 'bg-[#092B40] text-white hover:bg-[#124B68]'
                        }`}
                      >
                        Solicitar informações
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
  );
};
