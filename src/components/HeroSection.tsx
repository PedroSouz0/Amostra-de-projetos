"use client";

import { useEffect, useState } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  ShieldCheck,
  Zap,
  Lock,
  ArrowRight,
  TrendingUp,
  RotateCcw,
} from "lucide-react";

interface HeroSectionProps {
  onOpenCheckout: () => void;
}

const VSL_CHAPTERS = [
  {
    time: "00:00",
    headline: "Por que 87% dos anúncios no Instagram só queimam caixa",
    caption:
      "Impulsionar posts entrega seu dinheiro para quem gosta de curtir, não para quem tem o cartão na mão.",
  },
  {
    time: "02:14",
    headline: "A Engrenagem Escala Pro: Meta Ads + Google Fundo de Funil",
    caption:
      "Combine demanda gerada no Instagram com captura imediata no Google para vender todos os dias.",
  },
  {
    time: "05:42",
    headline: "Como escalar de R$ 50/dia para vendas previsíveis com ROAS positivo",
    caption:
      "Com nossa rotina de métricas de 3 minutos, você sabe exatamente quando pausar e quando dobrar a verba.",
  },
];

export function HeroSection({ onOpenCheckout }: HeroSectionProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 100;
        }
        return prev + 1.25;
      });
    }, 350);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const chapterIndex =
    progress < 34 ? 0 : progress < 68 ? 1 : 2;
  const activeChapter = VSL_CHAPTERS[chapterIndex];

  const handleTogglePlay = () => {
    if (progress >= 100) {
      setProgress(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-zinc-800/70 pt-10 pb-20 sm:pt-16 sm:pb-24">
      {/* Background radial glow + subtle grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-500/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-1/4 h-[240px] w-[240px] rounded-full bg-amber-500/8 blur-[100px]"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        {/* Brand eyebrow */}
        <div className="mb-6 flex flex-col items-center gap-3 text-center">
          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-2xl border border-zinc-800 bg-zinc-900/90 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-zinc-300 shadow-sm sm:rounded-full sm:px-4">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <TrendingUp className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span className="uppercase text-amber-400">Método Escala Pro</span>
            </span>
            <span className="hidden text-zinc-600 sm:inline">•</span>
            <span className="text-zinc-300">
              Domine o Tráfego Pago e Venda Todos os Dias
            </span>
          </div>

          <h1 className="max-w-4xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
            Transforme Cliques em{" "}
            <span className="whitespace-nowrap bg-gradient-to-r from-emerald-400 via-emerald-300 to-teal-300 bg-clip-text text-transparent">
              Lucro Real
            </span>{" "}
            Sem Depender de Sorte ou Agências Caras
          </h1>

          <p className="mt-2 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            O passo a passo validado para estruturar campanhas no{" "}
            <strong className="font-semibold text-zinc-200">Meta Ads</strong> e{" "}
            <strong className="font-semibold text-zinc-200">Google Ads</strong>,
            criar anúncios que atraem compradores qualificados e construir uma
            máquina previsível de vendas diárias — mesmo começando com verba enxuta.
          </p>
        </div>

        {/* VSL Player Stylized Container */}
        <div className="mx-auto mt-8 max-w-3xl sm:mt-10">
          <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl shadow-black/70 ring-1 ring-white/5">
            {/* Top player chrome bar */}
            <div className="flex items-center justify-between gap-2 border-b border-zinc-800/80 bg-zinc-950/80 px-3.5 py-2.5 text-xs sm:px-4">
              <div className="flex min-w-0 items-center gap-2">
                <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                <span className="truncate font-semibold tracking-wide text-zinc-300">
                  AULA APRESENTAÇÃO — MÉTODO ESCALA PRO
                </span>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded bg-amber-500/15 px-2 py-0.5 text-[11px] font-semibold text-amber-400">
                08:42 min
              </span>
            </div>

            {/* 16:9 VSL Viewport (expands cleanly on mobile when playing) */}
            <div className="relative min-h-[300px] w-full overflow-hidden bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 sm:min-h-0 sm:aspect-video">
              {/* Subtle dashboard/chart decorative background */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(16,185,129,0.16),transparent_48%),radial-gradient(circle_at_80%_75%,rgba(245,158,11,0.12),transparent_45%)]"
              />

              {!isPlaying && progress === 0 ? (
                /* Initial Thumbnail Overlay with Animated Play Button */
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label="Assistir vídeo de apresentação do Método Escala Pro"
                  className="group relative flex min-h-[300px] w-full flex-col items-center justify-center p-6 text-center focus:outline-none sm:h-full sm:min-h-0 cursor-pointer"
                >
                  {/* Decorative floating KPI chips visible only on initial thumbnail */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 left-4 hidden rounded-xl border border-zinc-800/90 bg-zinc-950/75 px-3 py-2 text-left backdrop-blur-sm sm:block"
                  >
                    <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">
                      ROAS Médio da Semana
                    </p>
                    <p className="text-sm font-bold text-emerald-400">5,24x ↑</p>
                  </div>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 right-4 hidden rounded-xl border border-zinc-800/90 bg-zinc-950/75 px-3 py-2 text-left backdrop-blur-sm sm:block"
                  >
                    <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">
                      Vendas Hoje (Automático)
                    </p>
                    <p className="text-sm font-bold text-amber-400">R$ 4.890,00</p>
                  </div>

                  <div className="relative mb-5 flex items-center justify-center">
                    <span className="animate-play-ring absolute h-20 w-20 rounded-full bg-emerald-500/35 sm:h-24 sm:w-24" />
                    <span className="animate-play-ring-delayed absolute h-20 w-20 rounded-full bg-emerald-500/25 sm:h-24 sm:w-24" />
                    <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#10B981] text-zinc-950 shadow-xl shadow-emerald-500/40 transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#059669] sm:h-20 sm:w-20">
                      <Play className="ml-1 h-7 w-7 fill-zinc-950 sm:h-8 sm:w-8" />
                    </span>
                  </div>

                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-emerald-300">
                    Clique para ativar o som e assistir
                  </span>
                  <p className="mt-2.5 max-w-md text-sm font-semibold text-white sm:text-base">
                    Descubra o sistema exato de 3 pilares para transformar cada
                    R$ 1 em anúncios em lucro previsível
                  </p>
                </button>
              ) : (
                /* Interactive Simulated VSL Playback State */
                <div className="relative flex min-h-[300px] w-full flex-col justify-between gap-4 p-4 sm:h-full sm:min-h-0 sm:gap-0 sm:p-8">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-zinc-950/80 px-3 py-1 text-[11px] font-semibold text-emerald-400">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                      {progress >= 100
                        ? "APRESENTAÇÃO CONCLUÍDA"
                        : `CAPÍTULO ${chapterIndex + 1}/3 • ${activeChapter.time}`}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIsMuted((prev) => !prev)}
                        aria-label={isMuted ? "Ativar áudio" : "Silenciar áudio"}
                        className="rounded-lg border border-zinc-700/80 bg-zinc-950/80 p-2 text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white cursor-pointer"
                      >
                        {isMuted ? (
                          <VolumeX className="h-4 w-4 text-amber-400" />
                        ) : (
                          <Volume2 className="h-4 w-4 text-emerald-400" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleTogglePlay}
                        aria-label={
                          progress >= 100
                            ? "Assistir novamente"
                            : isPlaying
                            ? "Pausar vídeo"
                            : "Continuar vídeo"
                        }
                        className="rounded-lg border border-zinc-700/80 bg-zinc-950/80 p-2 text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white cursor-pointer"
                      >
                        {progress >= 100 ? (
                          <RotateCcw className="h-4 w-4" />
                        ) : isPlaying ? (
                          <Pause className="h-4 w-4" />
                        ) : (
                          <Play className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Dynamic VSL Slide Caption */}
                  <div className="my-auto mx-auto max-w-xl text-center">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-amber-400 sm:text-xs">
                      Resumo Visual da Aula
                    </p>
                    <h2 className="mt-1.5 text-base font-extrabold leading-snug text-white sm:mt-2 sm:text-2xl">
                      {activeChapter.headline}
                    </h2>
                    <p className="mt-2 rounded-xl border border-zinc-800 bg-zinc-950/85 px-3.5 py-2 text-xs leading-relaxed text-zinc-200 sm:mt-2.5 sm:px-4 sm:py-2.5 sm:text-sm">
                      “{activeChapter.caption}”
                    </p>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1.5">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-amber-400 transition-all duration-300"
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-zinc-400">
                      <span>{isPlaying ? "Reproduzindo prévia..." : progress >= 100 ? "Prévia finalizada" : "Pausado"}</span>
                      <span>{Math.round(progress)}%</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Primary CTA + Trust Badges */}
        <div className="mt-9 flex flex-col items-center">
          <button
            type="button"
            onClick={onOpenCheckout}
            className="group inline-flex w-full max-w-md items-center justify-center gap-2 rounded-xl bg-[#10B981] px-5 py-4 text-center text-sm font-extrabold tracking-wide text-zinc-950 shadow-lg shadow-emerald-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#059669] hover:text-white active:translate-y-0 sm:w-auto sm:max-w-none sm:gap-2.5 sm:px-10 sm:py-4.5 sm:text-base cursor-pointer"
          >
            <span>QUERO GARANTIR MINHA VAGA AGORA</span>
            <ArrowRight className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
          </button>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs font-medium text-zinc-400 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-4 w-4 text-emerald-400" />
              Compra 100% Segura
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-amber-400" />
              Acesso Imediato no E-mail
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              Garantia Incondicional de 7 Dias
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

