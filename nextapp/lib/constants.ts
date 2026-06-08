// ─── Munhoz Filho · Constantes do Site ──────────────────────────────────────

export const SITE = {
  name: 'Munhoz Filho',
  fullName: 'Munhoz Filho Sociedade de Advogados',
  tagline: 'Advocacia de excelência, comprometimento com o resultado.',
  oab: 'OAB/SP',
  cnpj: '00.000.000/0001-00',
  since: 1998,
} as const;

export const CONTACT = {
  phone: '(11) 3333-4444',
  phoneHref: 'tel:+551133334444',
  whatsapp: '(11) 99999-8888',
  whatsappHref: 'https://wa.me/5511999998888?text=Olá,%20gostaria%20de%20agendar%20uma%20consulta.',
  email: 'contato@munhozfilho.adv.br',
  emailHref: 'mailto:contato@munhozfilho.adv.br',
  address: 'Av. Paulista, 1000 · 12º andar',
  neighborhood: 'Bela Vista · São Paulo — SP',
  cep: 'CEP 01310-100',
  mapsHref: 'https://maps.google.com/?q=Av+Paulista+1000+São+Paulo+SP',
  hours: 'Segunda a Sexta: 9h às 18h',
  linkedin: 'https://linkedin.com/company/munhozfilho',
  instagram: 'https://instagram.com/munhozfilhoadvogados',
} as const;

export const STATS = [
  { value: 25, suffix: '+', label: 'Anos de Experiência' },
  { value: 1200, suffix: '+', label: 'Casos Concluídos' },
  { value: 98, suffix: '%', label: 'Taxa de Êxito' },
  { value: 500, suffix: '+', label: 'Clientes Atendidos' },
] as const;

export const PRACTICE_AREAS = [
  {
    id: 'civil',
    icon: 'Scale',
    title: 'Direito Civil',
    description:
      'Contratos, família, sucessões, responsabilidade civil e direitos reais. Protegemos seus interesses com precisão e profundidade.',
    topics: ['Contratos', 'Família', 'Sucessões', 'Responsabilidade Civil'],
  },
  {
    id: 'criminal',
    icon: 'ShieldCheck',
    title: 'Direito Criminal',
    description:
      'Defesa criminal especializada, habeas corpus, recursos e acompanhamento em todas as fases do processo penal.',
    topics: ['Defesa Criminal', 'Habeas Corpus', 'Recursos', 'Processo Penal'],
  },
  {
    id: 'trabalhista',
    icon: 'Briefcase',
    title: 'Direito Trabalhista',
    description:
      'Reclamações trabalhistas, consultoria preventiva e negociações coletivas. Representamos empresas e trabalhadores.',
    topics: ['Reclamações', 'Consultoria', 'Negociações', 'CLT'],
  },
  {
    id: 'empresarial',
    icon: 'Building2',
    title: 'Direito Empresarial',
    description:
      'Constituição de empresas, M&A, contratos comerciais e compliance. Assessoria jurídica estratégica para o seu negócio.',
    topics: ['M&A', 'Contratos', 'Compliance', 'Startups'],
  },
  {
    id: 'tributario',
    icon: 'Landmark',
    title: 'Direito Tributário',
    description:
      'Planejamento tributário, defesa em processos fiscais, recuperação de créditos e consultoria preventiva.',
    topics: ['Planejamento', 'Processos Fiscais', 'Recuperação', 'Consultoria'],
  },
  {
    id: 'imobiliario',
    icon: 'Home',
    title: 'Direito Imobiliário',
    description:
      'Compra, venda, locação, regularização de imóveis e ações possessórias. Segurança jurídica em todas as transações.',
    topics: ['Compra e Venda', 'Locação', 'Regularização', 'Possessórias'],
  },
] as const;

export const TESTIMONIALS = [
  {
    id: 1,
    initials: 'MF',
    name: 'Marcos Ferreira',
    location: 'São Paulo — SP',
    text: 'O escritório Munhoz Filho foi fundamental na resolução do meu processo de inventário. Profissionalismo impecável, comunicação constante e resultado acima do esperado.',
    area: 'Direito Civil',
  },
  {
    id: 2,
    initials: 'JC',
    name: 'Juliana Costa',
    location: 'Campinas — SP',
    text: 'Contratei o escritório para uma disputa trabalhista complexa. A Dra. Ana Paula demonstrou domínio absoluto da matéria e conquistamos um resultado excelente.',
    area: 'Direito Trabalhista',
  },
  {
    id: 3,
    initials: 'RL',
    name: 'Roberto Lima',
    location: 'Santos — SP',
    text: 'A assessoria tributária do Dr. Carlos foi decisiva para nossa empresa. Economizamos significativamente e temos segurança jurídica total. Recomendo com convicção.',
    area: 'Direito Tributário',
  },
  {
    id: 4,
    initials: 'PM',
    name: 'Patricia Moreira',
    location: 'Ribeirão Preto — SP',
    text: 'Em um momento delicado, o Dr. Ricardo nos orientou com serenidade e competência. A estratégia adotada foi brilhante. Um escritório que realmente cuida do cliente.',
    area: 'Direito Criminal',
  },
  {
    id: 5,
    initials: 'FS',
    name: 'Fernando Silva',
    location: 'Sorocaba — SP',
    text: 'Tivemos uma batalha imobiliária que parecia impossível. A equipe do Munhoz Filho transformou a situação com conhecimento técnico e perseverança admiráveis.',
    area: 'Direito Imobiliário',
  },
] as const;

export const FAQS = [
  {
    question: 'Como funciona a primeira consulta?',
    answer:
      'A primeira consulta é realizada presencialmente ou por videochamada. Nela, analisamos os detalhes do seu caso, esclarecemos dúvidas e apresentamos as estratégias jurídicas disponíveis, sem compromisso imediato.',
  },
  {
    question: 'Vocês atendem em quais cidades?',
    answer:
      'Temos sede em São Paulo (Av. Paulista) e atendemos clientes em todo o Estado de SP. Para casos em outros estados, trabalhamos com uma rede de advogados associados de confiança.',
  },
  {
    question: 'Qual é o custo dos honorários advocatícios?',
    answer:
      'Os honorários variam conforme a complexidade do caso e a área do direito envolvida. Trabalhamos com diferentes modalidades: honorários fixos, êxito ou mistos. Tudo é apresentado de forma transparente antes do início do trabalho.',
  },
  {
    question: 'Quanto tempo leva um processo judicial?',
    answer:
      'O tempo de duração de um processo varia muito dependendo da área, complexidade e instância. Em nosso escritório, trabalhamos ativamente para acelerar os trâmites e manter o cliente informado em cada etapa do processo.',
  },
  {
    question: 'O escritório faz consultoria jurídica preventiva?',
    answer:
      'Sim. A consultoria preventiva é um dos serviços mais valorizados que oferecemos, especialmente para empresas. Identificamos riscos antes que se tornem problemas, economizando tempo e recursos dos nossos clientes.',
  },
  {
    question: 'É possível agendar uma consulta online?',
    answer:
      'Sim, realizamos consultas por videochamada com a mesma qualidade e confidencialidade do atendimento presencial. Entre em contato pelo WhatsApp ou pelo formulário para agendar.',
  },
] as const;

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Consulta Inicial',
    description:
      'Apresente seu caso em uma reunião confidencial. Analisamos cada detalhe para compreender sua situação.',
  },
  {
    number: '02',
    title: 'Estratégia Jurídica',
    description:
      'Desenvolvemos um plano de ação personalizado com as melhores alternativas legais para o seu caso.',
  },
  {
    number: '03',
    title: 'Atuação Ativa',
    description:
      'Representamos você com vigor e técnica em todas as instâncias, defendendo seus direitos com dedicação total.',
  },
  {
    number: '04',
    title: 'Resultado e Acompanhamento',
    description:
      'Acompanhamos a execução da decisão e mantemos você informado até a conclusão definitiva do processo.',
  },
] as const;

export const DIFFERENTIALS = [
  {
    icon: 'UserCheck',
    title: 'Atendimento Personalizado',
    description:
      'Cada cliente recebe atenção exclusiva. Não somos uma fábrica de processos — conhecemos seu caso profundamente e tratamos sua situação com a individualidade que ela merece.',
  },
  {
    icon: 'Target',
    title: 'Estratégia Orientada ao Resultado',
    description:
      'Nossa abordagem é sempre focada em soluções práticas e eficazes. Combinamos técnica jurídica apurada com visão estratégica para maximizar suas chances de êxito.',
  },
  {
    icon: 'MessageSquare',
    title: 'Comunicação Transparente',
    description:
      'Você é mantido informado em cada etapa do processo. Clareza, honestidade e respeito ao seu tempo fazem parte do nosso compromisso com a excelência no atendimento.',
  },
] as const;
