import React from 'react';
import { ArrowUpRight, BadgeCheck, ShieldCheck } from 'lucide-react';
import type { SiteSettings } from '../types/odyssey';
import { isValidHttpUrl } from '../utils/whatsapp';

export const DEFAULT_CNPJ = '70.922.137/0001-89';
export const DEFAULT_CADASTUR_QUERY_URL = 'https://cadastur.turismo.gov.br/';

interface CompanyCredentialsProps {
  settings: Partial<SiteSettings>;
  variant: 'footer' | 'card' | 'contact';
}

export const CompanyCredentials: React.FC<CompanyCredentialsProps> = ({
  settings,
  variant,
}) => {
  const cnpj = (settings.cnpj || DEFAULT_CNPJ).trim() || DEFAULT_CNPJ;
  const cadasturNumber = (settings.cadasturNumber || '').trim();
  const cadasturUrl = isValidHttpUrl(settings.cadasturUrl)
    ? settings.cadasturUrl!.trim()
    : DEFAULT_CADASTUR_QUERY_URL;

  if (variant === 'footer') {
    return (
      <div className="pt-8 pb-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[#DCE8ED]/90">
          <div className="inline-flex items-center gap-2">
            <ShieldCheck size={16} className="text-[#B99A69] shrink-0" />
            <span className="font-semibold text-white tracking-[0.04em]">
              Empresa licenciada
            </span>
          </div>

          <span className="hidden sm:inline text-white/20" aria-hidden="true">
            |
          </span>

          <div className="inline-flex items-baseline gap-2">
            <span className="text-[#DCE8ED]/60 uppercase tracking-[0.1em] text-[10px]">
              CNPJ
            </span>
            <span className="font-medium text-white tabular-nums">{cnpj}</span>
          </div>
        </div>

        <a
          href={cadasturUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2.5 self-start sm:self-auto px-4 py-2 rounded-full border border-[#B99A69]/35 bg-white/[0.04] hover:bg-white/[0.08] hover:border-[#B99A69]/70 transition-colors text-xs"
        >
          <BadgeCheck size={15} className="text-[#B99A69] shrink-0" />
          <span className="flex flex-wrap items-baseline gap-1.5">
            <span className="font-semibold text-white">Cadastur</span>
            <span className="text-[#DCE8ED]/75">
              {cadasturNumber ? `Nº ${cadasturNumber}` : 'Ministério do Turismo'}
            </span>
          </span>
          <ArrowUpRight size={13} className="text-[#B99A69] shrink-0" />
        </a>
      </div>
    );
  }

  if (variant === 'contact') {
    return (
      <div className="space-y-3 py-6">
        <p className="text-xs font-medium tracking-[0.12em] text-[#B99A69] flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5" />
          Empresa licenciada
        </p>
        <div className="space-y-2">
          <p className="text-sm text-[#092B40]">
            <span className="text-[#788993] mr-2">CNPJ:</span>
            <span className="font-semibold tabular-nums">{cnpj}</span>
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#092B40]">
            <span className="inline-flex items-center gap-1.5">
              <BadgeCheck size={15} className="text-[#B99A69] shrink-0" />
              <span className="font-medium">
                {cadasturNumber
                  ? `Cadastur: ${cadasturNumber}`
                  : 'Cadastur · Ministério do Turismo'}
              </span>
            </span>
            <a
              href={cadasturUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#124B68] hover:text-[#092B40] underline underline-offset-4"
            >
              Verificar registro
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-14 p-7 lg:p-8 rounded-3xl border border-[#092B40]/12 bg-[#F5F7F8] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
      <div className="space-y-2">
        <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69] inline-flex items-center gap-1.5">
          <ShieldCheck size={15} />
          Empresa licenciada
        </p>
        <h3 className="font-display text-2xl text-[#092B40]">
          Transparência e segurança para a sua viagem
        </h3>
        <p className="text-sm text-[#17232B]/75 max-w-xl leading-relaxed">
          Odyssey Tur — Presidente Prudente, SP. Atuação regularizada e registro
          no Cadastur (Ministério do Turismo) para você planejar com confiança.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 lg:shrink-0">
        <div className="px-5 py-3.5 rounded-2xl bg-white border border-[#092B40]/10">
          <p className="text-[10px] uppercase tracking-[0.12em] text-[#788993] mb-1">
            CNPJ
          </p>
          <p className="text-sm font-semibold text-[#092B40] tabular-nums whitespace-nowrap">
            {cnpj}
          </p>
        </div>

        <a
          href={cadasturUrl}
          target="_blank"
          rel="noreferrer"
          className="px-5 py-3.5 rounded-2xl bg-[#092B40] text-white hover:bg-[#124B68] transition-colors flex items-center gap-3"
        >
          <BadgeCheck size={20} className="text-[#B99A69] shrink-0" />
          <div>
            <p className="text-[10px] uppercase tracking-[0.12em] text-[#DCE8ED]/75 mb-0.5">
              Cadastur · MTur
            </p>
            <p className="text-sm font-semibold whitespace-nowrap inline-flex items-center gap-1.5">
              {cadasturNumber || 'Consultar cadastro'}
              <ArrowUpRight size={14} className="text-[#B99A69]" />
            </p>
          </div>
        </a>
      </div>
    </div>
  );
};
