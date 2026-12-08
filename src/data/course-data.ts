export interface PainPoint {
  id: string;
  tag: string;
  title: string;
  description: string;
  solution: string;
  icon: "flame" | "barChart" | "messageSquareOff";
}

export interface CourseModule {
  number: string;
  title: string;
  subtitle: string;
  lessonsCount: string;
  duration: string;
  topics: string[];
}

export interface BonusItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  originalPrice: string;
  icon: "sparkles" | "table" | "users";
}

export interface Testimonial {
  id: string;
  name: string;
  initials: string;
  role: string;
  city: string;
  resultBadge: string;
  quote: string;
  avatarGradient: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PAIN_POINTS: PainPoint[] = [
  {
    id: "impulsionar",
    tag: "Dinheiro desperdiçado",
    title: "Queima dinheiro impulsionando posts",
    description:
      "Você clica no botão azul do Instagram, ganha curtidas e seguidores que nunca compram, enquanto o boleto do cartão chega sem o retorno esperado no caixa.",
    solution:
      "Estruture campanhas profissionais no Gerenciador de Anúncios focadas 100% em conversão e margem de lucro.",
    icon: "flame",
  },
  {
    id: "metricas",
    tag: "Decisões no escuro",
    title: "Não sabe analisar métricas",
    description:
      "Abre o painel do Meta ou do Google, vê dezenas de siglas como CTR, CPA, ROAS e CPM e desliga anúncios bons cedo demais — ou mantém campanhas ruins rodando.",
    solution:
      "Domine nosso checklist visual de 3 minutos para saber exatamente o que pausar, o que ajustar e onde colocar mais verba.",
    icon: "barChart",
  },
  {
    id: "curiosos",
    tag: "Tempo perdido no atendimento",
    title: "Fica refém de curiosos no WhatsApp",
    description:
      "Recebe dezenas de mensagens perguntando apenas 'qual o valor?' e somem em seguida, drenando sua energia e travando o crescimento do seu negócio.",
    solution:
      "Atraia leads qualificados com intenção real de compra usando filtros de criativo, segmentação e scripts validados.",
    icon: "messageSquareOff",
  },
];

export const COURSE_MODULES: CourseModule[] = [
  {
    number: "01",
    title: "Módulo 1: Fundação e Estrutura",
    subtitle:
      "Prepare seu ecossistema de vendas blindado contra bloqueios e pronto para rastrear cada real investido.",
    lessonsCount: "8 aulas",
    duration: "2h 15min",
    topics: [
      "Arquitetura de Business Manager blindada, contas de anúncio e contingência simples",
      "Configuração completa do Pixel da Meta, API de Conversões e Tag do Google Ads",
      "Diagnóstico de oferta: como deixar seu produto ou serviço irresistível antes de anunciar",
      "Mapa de funil lucrativo: escolhendo entre venda direta, WhatsApp ou captura de leads",
    ],
  },
  {
    number: "02",
    title: "Módulo 2: Meta Ads na Prática",
    subtitle:
      "Suba campanhas de alta performance no Instagram e Facebook do absoluto zero, mesmo com verba enxuta.",
    lessonsCount: "11 aulas",
    duration: "3h 40min",
    topics: [
      "Estrutura de campanhas de teste para começar com R$ 30 a R$ 50 por dia com segurança",
      "Segmentação moderna: Públicos Abertos (Advantage+), Lookalikes e Remarketing lucrativo",
      "Campanhas de Mensagens para WhatsApp que filtram curiosos logo no clique",
      "Campanhas de Conversão para página de vendas e checkout com foco em CPA baixo",
    ],
  },
  {
    number: "03",
    title: "Módulo 3: Google Ads Fundo de Funil",
    subtitle:
      "Capture clientes no exato momento em que estão pesquisando pelo que você vende no Google.",
    lessonsCount: "9 aulas",
    duration: "2h 50min",
    topics: [
      "Pesquisa estratégica de palavras-chave com alta intenção de compra imediata",
      "Lista pronta de palavras-chave negativas para bloquear cliques desqualificados",
      "Criação de anúncios responsivos na Rede de Pesquisa com Índice de Qualidade elevado",
      "Estratégias de lances inteligentes (Maximizar Conversões e CPA Desejado) sem queimar verba",
    ],
  },
  {
    number: "04",
    title: "Módulo 4: Criativos que Convertem",
    subtitle:
      "O método prático para produzir anúncios em vídeo e imagem que param o scroll e vendem sem precisar de estúdio.",
    lessonsCount: "8 aulas",
    duration: "2h 25min",
    topics: [
      "Fórmula G.A.C. (Gancho, Argumento e Chamada) para reter atenção nos primeiros 3 segundos",
      "Roteiros de anúncios gravados com o celular que superam produções caras de agência",
      "Anúncios estáticos e carrosséis de alto CTR usando modelos editáveis prontos",
      "Rotina de teste de criativos: como identificar vencedores antes de escalar o orçamento",
    ],
  },
  {
    number: "05",
    title: "Módulo 5: Escala e Otimização",
    subtitle:
      "Leia os números com clareza cirúrgica e multiplique o faturamento mantendo seu ROAS saudável.",
    lessonsCount: "10 aulas",
    duration: "3h 10min",
    topics: [
      "Painel de métricas personalizado: as 6 colunas que realmente importam no seu negócio",
      "Árvore de decisão prática: quando otimizar criativo, público ou página de destino",
      "Escala horizontal e escala vertical passo a passo sem desequilibrar o algoritmo",
      "Como estabilizar vendas diárias e prever seu faturamento com 30 dias de antecedência",
    ],
  },
  {
    number: "06",
    title: "Módulo 6: Automação e Fechamento",
    subtitle:
      "Transforme cada lead captado em dinheiro no bolso com atendimento ágil, follow-up e processos automatizados.",
    lessonsCount: "7 aulas",
    duration: "2h 05min",
    topics: [
      "Fluxo de qualificação automática e respostas rápidas para WhatsApp Business",
      "Scripts persuasivos de abordagem, quebra de objeções e fechamento no 1 a 1",
      "Sequência de follow-up de 7 dias para recuperar até 35% das vendas perdidas",
      "Integração de leads com planilhas e CRM simples para nunca perder uma oportunidade",
    ],
  },
];

export const BONUSES: BonusItem[] = [
  {
    id: "criativos",
    badge: "Bônus #01",
    title: "Pack de +50 Criativos Validados",
    description:
      "Biblioteca editável com modelos de anúncios em imagem, carrossel e roteiros de vídeo que já geraram múltiplos 6 dígitos em vendas.",
    highlights: [
      "Templates prontos no Canva",
      "15 roteiros de Reels/Stories que vendem",
      "Banco de ganchos de alta retenção",
    ],
    originalPrice: "R$ 297",
    icon: "sparkles",
  },
  {
    id: "planilha",
    badge: "Bônus #02",
    title: "Planilha Automática de ROI",
    description:
      "Controle seu investimento diário, CPA, ROAS e lucro líquido em um painel visual automatizado — basta preencher 3 campos por dia.",
    highlights: [
      "Cálculo automático de margem real",
      "Alertas visuais de meta batida",
      "Compatível com Excel e Google Sheets",
    ],
    originalPrice: "R$ 197",
    icon: "table",
  },
  {
    id: "comunidade",
    badge: "Bônus #03",
    title: "Comunidade VIP no WhatsApp",
    description:
      "Acesso exclusivo ao grupo fechado da Turma 08 para trocar bastidores, validar seus criativos e tirar dúvidas direto com mentores e alunos.",
    highlights: [
      "Feedback semanal de campanhas",
      "Networking com empreendedores ativos",
      "Avisos em tempo real de mudanças nos algoritmos",
    ],
    originalPrice: "R$ 297",
    icon: "users",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "rafael",
    name: "Rafael Mendes",
    initials: "RM",
    role: "Dono de E-commerce de Moda Masculina",
    city: "Curitiba, PR",
    resultBadge: "ROAS de 1,8x para 5,4x em 45 dias",
    quote:
      "Eu gastava R$ 3.500 por mês com agência e não entendia por que o lucro nunca sobrava. Com o Módulo 4 e a rotina de métricas do Escala Pro, assumi minhas próprias campanhas e hoje vendo todos os dias com previsibilidade.",
    avatarGradient: "from-emerald-500 to-teal-700",
  },
  {
    id: "camila",
    name: "Camila Ferraz",
    initials: "CF",
    role: "Proprietária de Clínica de Estética Avançada",
    city: "Campinas, SP",
    resultBadge: "Agenda lotada + 42 pacientes novos/mês",
    quote:
      "Antes eu só impulsionava post e meu WhatsApp enchia de gente pedindo preço e sumindo. Aplicando a campanha de fundo de funil no Google e o script de qualificação, reduzi meu custo por agendamento em 61%.",
    avatarGradient: "from-amber-500 to-orange-700",
  },
  {
    id: "lucas",
    name: "Lucas Andrade",
    initials: "LA",
    role: "Consultor e Infoprodutor",
    city: "Belo Horizonte, MG",
    resultBadge: "R$ 38.400 faturados no 2º mês",
    quote:
      "Sempre achei tráfego pago um bicho de sete cabeças. As aulas vão direto ao ponto, sem enrolação teórica. Na segunda semana já recuperei o valor da inscrição e hoje escalo com a Planilha de ROI aberta todo dia.",
    avatarGradient: "from-emerald-400 to-cyan-700",
  },
];

export const OFFER_INCLUDES: string[] = [
  "Acesso vitalício aos 6 módulos completos do Método Escala Pro (+50 aulas práticas)",
  "Todas as atualizações futuras de Meta Ads e Google Ads sem pagar nada a mais",
  "Bônus #1: Pack de +50 Criativos Validados editáveis (De R$\u00A0297 por R$\u00A00)",
  "Bônus #2: Planilha Automática de ROI e Lucro Líquido (De R$\u00A0197 por R$\u00A00)",
  "Bônus #3: Acesso à Comunidade VIP no WhatsApp da Turma 08 (De R$\u00A0297 por R$\u00A00)",
  "Suporte dedicado dentro da plataforma de alunos para tirar dúvidas técnicas",
  "Certificado digital de conclusão do Método Escala Pro",
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "acesso",
    question: "O acesso ao Método Escala Pro é realmente vitalício?",
    answer:
      "Sim! Ao garantir sua vaga na Turma 08, você recebe acesso vitalício a todo o treinamento, incluindo os 6 módulos, os materiais de apoio e todas as atualizações futuras das plataformas de anúncios — sem mensalidades ou taxas de renovação.",
  },
  {
    id: "suporte",
    question: "Como funciona o suporte se eu travar ao subir minhas campanhas?",
    answer:
      "Você nunca fica sozinho. Abaixo de cada aula existe uma área dedicada de dúvidas respondida diariamente pela nossa equipe técnica em até 24 horas úteis, além da Comunidade VIP no WhatsApp para trocar experiências e validar seus criativos.",
  },
  {
    id: "iniciantes",
    question: "Nunca anunciei antes. O método serve para iniciantes?",
    answer:
      "Com certeza. O Módulo 1 foi desenhado exatamente para pegar você pela mão desde a criação da conta de anúncios e configuração do Pixel até a primeira campanha no ar. E se você já anuncia, os módulos de Criativos, Métricas e Escala vão destravar seus resultados rapidamente.",
  },
  {
    id: "pagamento",
    question: "Quais são as formas de pagamento aceitas?",
    answer:
      "Você pode parcelar em até 12x de R$ 49,70 no cartão de crédito (inclusive usando dois cartões) ou pagar R$ 497,00 à vista via Pix com liberação imediata do acesso no seu e-mail em menos de 2 minutos.",
  },
  {
    id: "garantia",
    question: "Como funciona a Garantia Incondicional de 7 Dias?",
    answer:
      "É simples e sem letras miúdas: você entra hoje, assiste às aulas, baixa a Planilha de ROI e testa o método. Se por qualquer motivo achar que não é para você dentro de 7 dias corridos, basta enviar um único e-mail e devolvemos 100% do seu dinheiro.",
  },
];

