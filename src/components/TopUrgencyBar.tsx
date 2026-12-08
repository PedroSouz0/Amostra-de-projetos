"use client";

import { Flame, ArrowRight } from "lucide-react";

interface TopUrgencyBarProps {
  onOpenCheckout: () => void;
}

export function TopUrgencyBar({ onOpenCheckout }: TopUrgencyBarProps) {
  return (
    <div className="sticky top-0 z-40 w-full border-b border-amber-500/20 bg-zinc-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2.5 px-4 py-2.5 text-center text-xs sm:text-sm">
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
        </span>

        <p className="font-medium text-zinc-200">
          <Flame className="mr-1.5 inline-block h-3.5 w-3.5 -translate-y-0.5 text-amber-500" />
          Vagas promocionais para a{" "}
          <span className="font-semibold text-white">Turma 08</span> com{" "}
          <span className="font-bold text-amber-400">R$ 300 de desconto</span>
        </p>

        <button
          type="button"
          onClick={onOpenCheckout}
          className="ml-1 hidden items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-0.5 text-xs font-semibold text-emerald-400 transition-colors hover:bg-emerald-500/20 hover:text-emerald-300 sm:inline-flex cursor-pointer"
        >
          Garantir vaga
          <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}

