import { Star, BadgeCheck, TrendingUp } from "lucide-react";
import { TESTIMONIALS } from "@/data/course-data";

export function TestimonialsSection() {
  return (
    <section
      id="depoimentos"
      className="relative border-b border-zinc-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <BadgeCheck className="h-3.5 w-3.5" />
            Prova Social Real
          </span>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Quem aplica o método sai do achismo e colhe resultado no caixa
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Veja o que alunos das turmas anteriores alcançaram ao assumir o
            controle das próprias campanhas de tráfego pago.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-2xl border border-[#27272A] bg-[#18181B] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-black/50 sm:p-7"
            >
              <div>
                {/* 5-star rating */}
                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center gap-1"
                    aria-label="Avaliação 5 de 5 estrelas"
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-zinc-500">
                    Aluno verificado
                  </span>
                </div>

                {/* Result highlight badge */}
                <div className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-400">
                  <TrendingUp className="h-3.5 w-3.5 shrink-0" />
                  <span>{item.resultBadge}</span>
                </div>

                {/* Quote */}
                <blockquote className="mt-4 text-sm leading-relaxed text-zinc-300">
                  “{item.quote}”
                </blockquote>
              </div>

              {/* Author with stylized initials avatar */}
              <div className="mt-6 flex items-center gap-3.5 border-t border-zinc-800/90 pt-5">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${item.avatarGradient} text-sm font-extrabold text-white shadow-inner ring-2 ring-zinc-800`}
                  aria-hidden="true"
                >
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-white">
                    {item.name}
                  </p>
                  <p className="truncate text-xs text-zinc-400">{item.role}</p>
                  <p className="text-[11px] text-zinc-500">{item.city}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

