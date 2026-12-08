"use client";

import { useState } from "react";
import { ChevronDown, PlayCircle, Clock, Check, Layers } from "lucide-react";
import { COURSE_MODULES } from "@/data/course-data";

export function ModulesSection() {
  const [openModules, setOpenModules] = useState<string[]>(["01"]);

  const toggleModule = (num: string) => {
    setOpenModules((prev) =>
      prev.includes(num) ? prev.filter((item) => item !== num) : [...prev, num]
    );
  };

  const allOpen = openModules.length === COURSE_MODULES.length;

  const toggleAll = () => {
    if (allOpen) {
      setOpenModules([]);
    } else {
      setOpenModules(COURSE_MODULES.map((m) => m.number));
    }
  };

  return (
    <section
      id="modulos"
      className="relative border-b border-zinc-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <Layers className="h-3.5 w-3.5" />
            Conteúdo do Curso
          </span>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            A trilha completa em 6 módulos práticos — do zero à escala diária
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Mais de 50 aulas diretas ao ponto, com tela compartilhada e
            checklists práticos para você aplicar no mesmo dia.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-medium text-zinc-400 sm:text-sm">
            6 módulos • 53 aulas • 16h 25min de conteúdo prático
          </p>
          <button
            type="button"
            onClick={toggleAll}
            className="shrink-0 whitespace-nowrap text-xs font-semibold text-emerald-400 transition-colors hover:text-emerald-300 cursor-pointer"
          >
            {allOpen ? "Recolher todos" : "Expandir todos"}
          </button>
        </div>

        <div className="mt-4 space-y-3.5">
          {COURSE_MODULES.map((mod) => {
            const isOpen = openModules.includes(mod.number);
            return (
              <div
                key={mod.number}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-emerald-500/45 bg-[#18181B] shadow-lg shadow-emerald-950/20"
                    : "border-[#27272A] bg-[#18181B]/80 hover:border-zinc-700"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleModule(mod.number)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6 cursor-pointer"
                >
                  <div className="flex min-w-0 items-start gap-3.5 sm:gap-4">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-sm font-extrabold transition-colors sm:h-11 sm:w-11 ${
                        isOpen
                          ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
                          : "border-zinc-700/80 bg-zinc-950 text-amber-400"
                      }`}
                    >
                      {mod.number}
                    </span>

                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-white sm:text-lg">
                        {mod.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                        {mod.subtitle}
                      </p>
                      <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[11px] font-medium text-zinc-500">
                        <span className="inline-flex items-center gap-1">
                          <PlayCircle className="h-3.5 w-3.5 text-emerald-500" />
                          {mod.lessonsCount}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-amber-500" />
                          {mod.duration}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950/70 text-zinc-400 transition-transform duration-300 ${
                      isOpen ? "rotate-180 border-emerald-500/30 text-emerald-400" : ""
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-zinc-800/80 bg-zinc-950/45 px-5 py-5 sm:px-6">
                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-400">
                      O que você vai dominar neste módulo:
                    </p>
                    <ul className="space-y-2.5">
                      {mod.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-start gap-2.5 text-sm text-zinc-300"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                            <Check className="h-3 w-3 stroke-[3]" />
                          </span>
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

