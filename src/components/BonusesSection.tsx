import { Gift, Sparkles, Table2, Users, Check } from "lucide-react";
import { BONUSES, type BonusItem } from "@/data/course-data";

const BONUS_ICON_MAP: Record<BonusItem["icon"], typeof Sparkles> = {
  sparkles: Sparkles,
  table: Table2,
  users: Users,
};

export function BonusesSection() {
  return (
    <section
      id="bonus"
      className="relative overflow-hidden border-b border-zinc-800/70 py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[320px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/7 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-400">
            <Gift className="h-3.5 w-3.5" />
            Bônus Exclusivos • Somente Hoje
          </span>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Entrando hoje na Turma 08, você leva{" "}
            <span className="text-amber-400">R$ 791 em bônus</span> gratuitos
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Ferramentas prontas e aceleradores práticos para você encurtar o
            caminho até o seu primeiro lucro consistente com anúncios.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BONUSES.map((bonus) => {
            const Icon = BONUS_ICON_MAP[bonus.icon];
            return (
              <article
                key={bonus.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#27272A] bg-[#18181B] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-950/20 sm:p-7"
              >
                {/* Top subtle amber highlight bar */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-amber-500/70 to-transparent opacity-70 transition-opacity group-hover:opacity-100"
                />

                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                      {bonus.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white sm:text-xl">
                    {bonus.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {bonus.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {bonus.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-zinc-300 sm:text-sm"
                      >
                        <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Crossed-out price block */}
                <div className="mt-6 flex flex-wrap items-baseline justify-between gap-2 rounded-xl border border-zinc-800 bg-zinc-950/80 px-4 py-3">
                  <span className="whitespace-nowrap text-xs font-medium text-zinc-400">
                    De{" "}
                    <span className="text-zinc-500 line-through">
                      {bonus.originalPrice}
                    </span>
                  </span>
                  <span className="whitespace-nowrap text-sm font-extrabold text-emerald-400">
                    por R$ 0{" "}
                    <span className="text-[11px] font-semibold text-emerald-500/80">
                      (GRÁTIS)
                    </span>
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

