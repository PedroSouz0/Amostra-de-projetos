import { Flame, BarChart3, MessageSquareOff, CheckCircle2 } from "lucide-react";
import { PAIN_POINTS, type PainPoint } from "@/data/course-data";

const ICON_MAP: Record<PainPoint["icon"], typeof Flame> = {
  flame: Flame,
  barChart: BarChart3,
  messageSquareOff: MessageSquareOff,
};

export function PainPointsSection() {
  return (
    <section
      id="para-quem-e"
      className="relative border-b border-zinc-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-400">
            Para quem é este método
          </span>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Se você se identifica com pelo menos um destes cenários, o{" "}
            <span className="text-emerald-400">Escala Pro</span> foi feito para você
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            O problema quase nunca é falta de verba ou um algoritmo “sabotando”
            sua conta — é anunciar sem um método claro de aquisição e análise.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PAIN_POINTS.map((item) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <article
                key={item.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#27272A] bg-[#18181B] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/45 hover:shadow-xl hover:shadow-black/50 sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-amber-500/70 to-transparent opacity-70 transition-opacity group-hover:opacity-100"
                />

                <div>
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-center text-xs font-bold uppercase tracking-wider text-amber-400">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/[0.08] p-4 sm:p-5">
                  <div className="mb-2 flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                    <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                      No método:
                    </span>
                  </div>
                  <p className="text-sm font-medium leading-relaxed text-zinc-100 sm:text-[15px]">
                    {item.solution}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

