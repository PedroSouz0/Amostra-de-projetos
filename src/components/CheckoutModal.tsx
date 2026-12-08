"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  X,
  Lock,
  ShieldCheck,
  CheckCircle2,
  CreditCard,
  QrCode,
  Loader2,
  User,
  Mail,
  Phone,
  Sparkles,
} from "lucide-react";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type PaymentMethod = "card" | "pix";

interface FormErrors {
  name?: string;
  email?: string;
  whatsapp?: string;
}

function formatBrazilPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Lock body scroll and close on Escape while modal is open
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setIsSuccess(false);
      setErrors({});
    }, 200);
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 3) {
      nextErrors.name = "Informe seu nome completo.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = "Digite um e-mail válido para receber seu acesso.";
    }
    const phoneDigits = whatsapp.replace(/\D/g, "");
    if (phoneDigits.length < 10) {
      nextErrors.whatsapp = "Informe um WhatsApp válido com DDD.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 850);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      onClick={handleClose}
    >
      <div
        className="animate-modal-in relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-2xl border border-[#27272A] bg-[#18181B] shadow-2xl shadow-black/80 ring-1 ring-white/5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top emerald-amber highlight */}
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-emerald-500 via-amber-400 to-emerald-500"
        />

        <button
          type="button"
          onClick={handleClose}
          aria-label="Fechar checkout"
          className="absolute top-4 right-4 rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {isSuccess ? (
          /* Success Confirmation Screen */
          <div className="p-6 text-center sm:p-8">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/15 text-emerald-400">
              <CheckCircle2 className="h-9 w-9" />
            </div>

            <span className="mt-4 inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-400">
              Vaga Reservada — Turma 08
            </span>

            <h3
              id="checkout-modal-title"
              className="mt-3 text-xl font-extrabold text-white sm:text-2xl"
            >
              Tudo pronto, {name.trim().split(" ")[0]}!
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
              Sua pré-inscrição com{" "}
              <strong className="text-amber-400">R$ 300 de desconto</strong> foi
              confirmada. Enviamos o link seguro de pagamento e os detalhes dos
              seus 3 bônus para:
            </p>

            <div className="mt-4 space-y-1.5 rounded-xl border border-zinc-800 bg-zinc-950/90 p-4 text-left text-xs text-zinc-300">
              <p>
                <span className="text-zinc-500">E-mail:</span>{" "}
                <strong className="text-white">{email}</strong>
              </p>
              <p>
                <span className="text-zinc-500">WhatsApp:</span>{" "}
                <strong className="text-white">{whatsapp}</strong>
              </p>
              <p>
                <span className="text-zinc-500">Condição escolhida:</span>{" "}
                <strong className="text-emerald-400">
                  {paymentMethod === "card"
                    ? "12x de R$ 49,70 no Cartão"
                    : "R$ 497,00 à vista no Pix"}
                </strong>
              </p>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="mt-6 w-full rounded-xl bg-[#10B981] py-3.5 text-sm font-extrabold text-zinc-950 transition-colors hover:bg-[#059669] hover:text-white cursor-pointer"
            >
              Voltar para a página
            </button>
          </div>
        ) : (
          /* Quick Checkout Form */
          <div className="p-6 sm:p-7">
            <div className="pr-10">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                <Sparkles className="h-3 w-3" />
                Checkout Rápido • Turma 08
              </span>
              <h3
                id="checkout-modal-title"
                className="mt-2.5 text-xl font-extrabold text-white"
              >
                Garanta sua vaga com desconto
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Preencha seus dados para liberar o acesso imediato e os 3 bônus
                gratuitos.
              </p>
            </div>

            {/* Order Summary Pill */}
            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-950/90 px-3.5 py-3 sm:px-4">
              <div className="min-w-0">
                <p className="text-xs font-bold text-white">
                  Método Escala Pro + 3 Bônus
                </p>
                <p className="text-[11px] text-zinc-400">
                  Acesso vitalício • Garantia de 7 dias
                </p>
              </div>
              <div className="shrink-0 text-right whitespace-nowrap">
                <p className="text-[11px] text-zinc-500 line-through">
                  R$ 997,00
                </p>
                <p className="text-sm font-extrabold text-emerald-400">
                  {paymentMethod === "card" ? "12x R$ 49,70" : "R$ 497 Pix"}
                </p>
              </div>
            </div>

            {/* Payment method switcher */}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPaymentMethod("card")}
                className={`flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border px-2.5 py-2.5 text-xs font-bold transition-all sm:gap-2 sm:px-3 cursor-pointer ${
                  paymentMethod === "card"
                    ? "border-emerald-500 bg-emerald-500/15 text-emerald-300"
                    : "border-zinc-800 bg-zinc-950/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                }`}
              >
                <CreditCard className="h-4 w-4 shrink-0" />
                <span>Cartão (12x)</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod("pix")}
                className={`flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border px-2.5 py-2.5 text-xs font-bold transition-all sm:gap-2 sm:px-3 cursor-pointer ${
                  paymentMethod === "pix"
                    ? "border-emerald-500 bg-emerald-500/15 text-emerald-300"
                    : "border-zinc-800 bg-zinc-950/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                }`}
              >
                <QrCode className="h-4 w-4 shrink-0" />
                <span>Pix (R$ 497)</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              {/* Nome */}
              <div>
                <label
                  htmlFor="checkout-name"
                  className="mb-1.5 block text-xs font-semibold text-zinc-300"
                >
                  Nome completo
                </label>
                <div className="relative">
                  <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <input
                    id="checkout-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Ex.: Mariana Silva"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    className={`w-full rounded-xl border bg-zinc-950 py-3 pr-4 pl-10 text-sm text-white placeholder-zinc-500 transition-colors focus:outline-none ${
                      errors.name
                        ? "border-red-500/70 focus:border-red-500"
                        : "border-zinc-800 focus:border-emerald-500"
                    }`}
                  />
                </div>
                {errors.name && (
                  <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                )}
              </div>

              {/* E-mail */}
              <div>
                <label
                  htmlFor="checkout-email"
                  className="mb-1.5 block text-xs font-semibold text-zinc-300"
                >
                  Seu melhor e-mail
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <input
                    id="checkout-email"
                    type="email"
                    autoComplete="email"
                    placeholder="voce@seudominio.com.br"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    className={`w-full rounded-xl border bg-zinc-950 py-3 pr-4 pl-10 text-sm text-white placeholder-zinc-500 transition-colors focus:outline-none ${
                      errors.email
                        ? "border-red-500/70 focus:border-red-500"
                        : "border-zinc-800 focus:border-emerald-500"
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                )}
              </div>

              {/* WhatsApp */}
              <div>
                <label
                  htmlFor="checkout-whatsapp"
                  className="mb-1.5 block text-xs font-semibold text-zinc-300"
                >
                  WhatsApp com DDD
                </label>
                <div className="relative">
                  <Phone className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <input
                    id="checkout-whatsapp"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    placeholder="(11) 99999-9999"
                    value={whatsapp}
                    onChange={(e) => {
                      setWhatsapp(formatBrazilPhone(e.target.value));
                      if (errors.whatsapp)
                        setErrors((p) => ({ ...p, whatsapp: undefined }));
                    }}
                    className={`w-full rounded-xl border bg-zinc-950 py-3 pr-4 pl-10 text-sm text-white placeholder-zinc-500 transition-colors focus:outline-none ${
                      errors.whatsapp
                        ? "border-red-500/70 focus:border-red-500"
                        : "border-zinc-800 focus:border-emerald-500"
                    }`}
                  />
                </div>
                {errors.whatsapp && (
                  <p className="mt-1 text-xs text-red-400">{errors.whatsapp}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] px-4 py-3.5 text-center text-sm font-extrabold tracking-wide text-zinc-950 shadow-lg shadow-emerald-500/25 transition-all hover:bg-[#059669] hover:text-white disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
                    <span>RESERVANDO SUA VAGA...</span>
                  </>
                ) : (
                  "FINALIZAR INSCRIÇÃO COM DESCONTO"
                )}
              </button>

              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-1 text-[11px] text-zinc-400">
                <span className="inline-flex items-center gap-1">
                  <Lock className="h-3.5 w-3.5 text-emerald-400" />
                  Ambiente Seguro SSL
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
                  Garantia de 7 Dias
                </span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

