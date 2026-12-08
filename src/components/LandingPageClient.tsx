"use client";

import { useState } from "react";
import { TopUrgencyBar } from "@/components/TopUrgencyBar";
import { HeroSection } from "@/components/HeroSection";
import { PainPointsSection } from "@/components/PainPointsSection";
import { ModulesSection } from "@/components/ModulesSection";
import { BonusesSection } from "@/components/BonusesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { OfferSection } from "@/components/OfferSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { CheckoutModal } from "@/components/CheckoutModal";

export function LandingPageClient() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const openCheckout = () => setIsCheckoutOpen(true);
  const closeCheckout = () => setIsCheckoutOpen(false);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#09090B] text-zinc-100">
      {/* 1. Barra de Topo (Urgência) */}
      <TopUrgencyBar onOpenCheckout={openCheckout} />

      <main>
        {/* 2. Hero Section (Dobra Principal) */}
        <HeroSection onOpenCheckout={openCheckout} />

        {/* 3. Seção de Dores e Identificação */}
        <PainPointsSection />

        {/* 4. Conteúdo do Curso (6 Módulos) */}
        <ModulesSection />

        {/* 5. Bônus Exclusivos */}
        <BonusesSection />

        {/* 6. Prova Social (Depoimentos) */}
        <TestimonialsSection />

        {/* 7. Oferta e Ancoragem de Preço */}
        <OfferSection onOpenCheckout={openCheckout} />

        {/* 8. FAQ (Perguntas Frequentes) */}
        <FaqSection />
      </main>

      {/* 9. Rodapé (Footer) */}
      <Footer />

      {/* Modal de Checkout Rápido */}
      <CheckoutModal isOpen={isCheckoutOpen} onClose={closeCheckout} />
    </div>
  );
}

