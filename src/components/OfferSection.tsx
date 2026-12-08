"use client";

import {
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Lock,
  Sparkles,
  CreditCard,
} from "lucide-react";
import { OFFER_INCLUDES } from "@/data/course-data";

interface OfferSectionProps {
  onOpenCheckout: () => void;
}

export function OfferSection({ onOpenCheckout }: OfferSectionProps) {
  return (
    <section
      id="oferta"
      className="relative overflow-hidden border-b border-zinc-800/70 py-20 sm:py-28"
    >
      {/* Background radial accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[480px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-400">
            <Sparkles className="h-3.5 w-3.5" />
            Condição Especial • Turma 08
          </span>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Chegou a hora de transformar anúncios em{" "}
            <span className="text-emerald-400">vendas previsíveis</span>
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">
            Garanta acesso imediato ao Método Escala Pro completo mais todos os
            bônus exclusivos com valor promocional.
          </p>
        </div>

        {/* Highlighted Centered Offer Card */}
        <div className="relative mt-10 overflow-hidden rounded-3xl border border-emerald-500/40 bg-[#18181B] p-6 shadow-2xl shadow-emerald-950/35 ring-1 ring-white/5 sm:p-10">
          {/* Top gradient accent bar */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-amber-400 to-emerald-500"
          />

          <div className="flex flex-col items-center text-center">
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-emerald-400">
              Acesso Completo + 3 Bônus Grátis
            </span>
            <h3 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
              Método Escala Pro — Turma 08
            </h3>
          </div>

          {/* Checklist of everything included */}
          <ul className="mt-7 space-y-3 border-y border-zinc-800/90 py-6">
            {OFFER_INCLUDES.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-zinc-200"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Anchored Pricing */}
          <div className="mt-7 text-center">
            <p className="text-sm font-medium text-zinc-400">
              De{" "}
              <span className="font-semibold text-zinc-500 line-through">
                R$ 997,00
              </span>{" "}
              por apenas
            </p>

            <div className="mt-2 flex flex-wrap items-baseline justify-center gap-x-1.5 gap-y-1">
              <span className="whitespace-nowrap text-xl font-bold text-zinc-300 sm:text-2xl">
                12x de
              </span>
              <span className="whitespace-nowrap text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
                R$ 49,70
              </span>
            </div>

            <p className="mt-2 text-sm font-semibold text-emerald-400 sm:text-base">
              ou R$ 497 à vista{" "}
              <span className="font-normal text-zinc-400">
                (Pix ou Cartão com acesso imediato)
              </span>
            </p>
          </div>

          {/* Pulsing Emerald CTA */}
          <div className="mt-8 flex flex-col items-center">
            <button
              type="button"
              onClick={onOpenCheckout}
              className="animate-cta-pulse group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] px-5 py-4 text-center text-sm font-extrabold tracking-wide text-zinc-950 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#059669] hover:text-white active:translate-y-0 sm:gap-2.5 sm:px-8 sm:py-4.5 sm:text-base cursor-pointer"
            >
              <span>QUERO GARANTIR MINHA VAGA AGORA</span>
              <ArrowRight className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-emerald-400" />
                Checkout criptografado
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CreditCard className="h-3.5 w-3.5 text-amber-400" />
                Pix, Cartão em até 12x ou 2 cartões
              </span>
            </div>
          </div>

          {/* 7-Day Unconditional Guarantee Badge */}
          <div className="mt-8 flex flex-col items-center gap-4 rounded-2xl border border-amber-500/30 bg-zinc-950/80 p-5 text-center sm:flex-row sm:text-left">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-amber-500/35 bg-amber-500/10 text-amber-400">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <div>
              <p className="text-sm font-extrabold uppercase tracking-wide text-amber-400">
                Garantia Incondicional de 7 Dias
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                Teste o Método Escala Pro sem risco algum. Assista às aulas,
                baixe os criativos e a planilha de ROI. Se em até 7 dias você
                não ficar satisfeito, devolvemos 100% do seu investimento sem
                burocracia.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

