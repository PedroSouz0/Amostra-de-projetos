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

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PAIN_POINTS.map((item) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <article
                key={item.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#27272A] bg-[#18181B] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-xl hover:shadow-black/50 sm:p-7"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-400 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full border border-zinc-800 bg-zinc-950/80 px-3 py-1 text-[11px] font-semibold text-zinc-400">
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

                <div className="mt-6 border-t border-zinc-800/90 pt-4">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <p className="text-xs leading-relaxed text-zinc-300">
                      <span className="font-semibold text-emerald-400">
                        No método:{" "}
                      </span>
                      {item.solution}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

