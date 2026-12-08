"use client";

import { useEffect, useState } from "react";
import { TrendingUp, X } from "lucide-react";

type LegalDoc = "terms" | "privacy" | null;

export function Footer() {
  const [openDoc, setOpenDoc] = useState<LegalDoc>(null);

  useEffect(() => {
    if (!openDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenDoc(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openDoc]);

  return (
    <footer className="bg-zinc-950 py-12 text-zinc-400">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 border-b border-zinc-800/80 pb-8 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
              <TrendingUp className="h-4 w-4" />
            </span>
            <span className="text-sm font-extrabold tracking-tight text-white">
              Método Escala Pro
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium">
            <button
              type="button"
              onClick={() => setOpenDoc("terms")}
              className="text-zinc-400 underline-offset-4 transition-colors hover:text-white hover:underline cursor-pointer"
            >
              Termos de Uso
            </button>
            <button
              type="button"
              onClick={() => setOpenDoc("privacy")}
              className="text-zinc-400 underline-offset-4 transition-colors hover:text-white hover:underline cursor-pointer"
            >
              Política de Privacidade
            </button>
          </div>
        </div>

        {/* Standard Infoproduct Legal Disclaimer */}
        <div className="mt-8 space-y-3 text-center text-xs leading-relaxed text-zinc-500">
          <p>
            <strong className="font-semibold text-zinc-400">Aviso Legal:</strong>{" "}
            Os resultados apresentados nesta página são exemplos reais de
            aplicação do método, mas podem variar de pessoa para pessoa conforme
            nicho, oferta, verba investida e dedicação na execução das aulas.
            Este treinamento não promete ganhos fáceis ou garantidos sem
            trabalho consistente.
          </p>
          <p>
            Este site não faz parte do Facebook, Instagram (Meta Platforms,
            Inc.) nem do Google (Alphabet Inc.). Além disso, este treinamento não
            é endossado ou patrocinado por nenhuma dessas empresas.
          </p>
          <p className="pt-3 text-xs font-medium text-zinc-400">
            © 2026 Método Escala Pro — Todos os direitos reservados
          </p>
        </div>
      </div>

      {/* Simple Legal Info Modal so Footer Links are Functional */}
      {openDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={
            openDoc === "terms" ? "Termos de Uso" : "Política de Privacidade"
          }
          onClick={() => setOpenDoc(null)}
        >
          <div
            className="animate-modal-in relative max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#27272A] bg-[#18181B] p-6 text-left shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpenDoc(null)}
              aria-label="Fechar janela"
              className="absolute top-4 right-4 rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="text-lg font-bold text-white">
              {openDoc === "terms" ? "Termos de Uso" : "Política de Privacidade"}
            </h3>

            {openDoc === "terms" ? (
              <div className="mt-4 space-y-3 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                <p>
                  Ao realizar a inscrição no <strong>Método Escala Pro</strong>,
                  o aluno recebe uma licença pessoal, individual e
                  intransferível de acesso vitalício ao conteúdo gravado e aos
                  materiais complementares disponibilizados na área de membros.
                </p>
                <p>
                  É proibida a reprodução, distribuição, revenda ou
                  compartilhamento de login com terceiros. O descumprimento
                  destas regras pode resultar na suspensão do acesso à
                  plataforma.
                </p>
                <p>
                  O aluno conta com Garantia Incondicional de 7 dias corridos a
                  partir da confirmação da compra, podendo solicitar reembolso
                  integral dentro deste prazo diretamente pelo canal de suporte.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                <p>
                  Respeitamos a sua privacidade em conformidade com a Lei Geral
                  de Proteção de Dados (LGPD — Lei nº 13.709/2018).
                </p>
                <p>
                  Os dados informados no formulário de inscrição (nome, e-mail e
                  WhatsApp) são utilizados exclusivamente para envio dos dados
                  de acesso ao curso, comunicações sobre a Turma 08 e suporte ao
                  aluno.
                </p>
                <p>
                  Nunca vendemos ou compartilhamos seus dados pessoais com
                  terceiros para fins não autorizados. Você pode solicitar a
                  exclusão dos seus dados a qualquer momento.
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setOpenDoc(null)}
              className="mt-6 w-full rounded-xl bg-zinc-800 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 cursor-pointer"
            >
              Entendi
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}

