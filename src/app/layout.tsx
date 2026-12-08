import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Método Escala Pro — Domine o Tráfego Pago e Venda Todos os Dias",
  description:
    "Transforme cliques em lucro real sem depender de sorte ou agências caras. Domine Meta Ads, Google Ads fundo de funil, criativos de alta conversão e escala previsível.",
  openGraph: {
    title: "Método Escala Pro — Domine o Tráfego Pago e Venda Todos os Dias",
    description:
      "O método prático para estruturar campanhas lucrativas no Meta Ads e Google Ads e gerar vendas previsíveis todos os dias.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${plusJakartaSans.variable} dark scroll-smooth h-full antialiased overflow-x-clip`}
    >
      <body className="min-h-full flex flex-col bg-[#09090B] text-zinc-100 font-sans selection:bg-emerald-500/30 selection:text-emerald-200 overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
