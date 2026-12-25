export interface DivisionData {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  summary: string;
  heroImage: string;
  heroImageAlt: string;
  officialLogo?: string;
  cnaes: string[];
  standards: string[];
  normativeHighlights?: {
    code: string;
    detail: string;
  }[];
  services: {
    title: string;
    detail: string;
  }[];
  deliverables: string[];
  featuredMetric: {
    value: string;
    label: string;
  };
  quoteValue: string;
}

export const DIVISIONS: DivisionData[] = [
  {
    slug: "industrial",
    name: "Técnica Brasil - MG Industrial",
    shortName: "Industrial",
    tagline:
      "Caldeiraria pesada, PRFV e PEAD, fabricação de spools, cálculo estrutural FEA e retrofit industrial",
    summary:
      "Unidade voltada à fabricação industrial pesada, compósitos em PRFV e engenharia estrutural sob encomenda — do projeto à operação. Operamos pipe shops de alta capacidade para spools em aço carbono, aço liga, inox e PEAD, além de vasos, tanques, filtros, lavadores, trocadores e estruturas metálicas ou em PRFV sob ASME Seção IX (ed. 2025).",
    heroImage: "/media/obras/obra-01-torre-processo.jpg",
    heroImageAlt: "Torre de processo e estruturas industriais em planta pesada",
    officialLogo: "/media/logo-engenharia-industrial.jpg",
    cnaes: [
      "25.13-6-00 — Fabricação de obras de caldeiraria pesada",
      "33.11-2-00 — Manutenção e reparação de tanques, reservatórios metálicos e caldeiras",
      "22.29-3-02 — Fabricação de artefatos de material plástico e compósitos (PRFV) para usos industriais",
      "25.42-0-00 — Fabricação de artigos de serralheria industrial",
      "71.12-0-00 — Serviços de engenharia",
      "71.20-1-00 — Testes e análises técnicas",
    ],
    standards: [
      "ASME Sec. IX (ed. 2025)",
      "ASME Sec. VIII",
      "ASME B31",
      "ASME RTP-1",
      "ABNT NBR 15708",
      "AWS D1.1",
      "ABNT NBR 8800",
      "ABNT NBR 6123:2023",
      "NR-13",
      "CONFEA 1.137/2023",
      "ISO 9001",
    ],
    normativeHighlights: [
      {
        code: "ASME Seção IX (BPVC — ed. 2025 · vigência obrigatória desde jan/2026)",
        detail:
          "Define as regras para qualificar procedimentos e profissionais de soldagem, brasagem e fusão plástica, exigida por códigos de construção como ASME Seção VIII (vasos de pressão) e ASME B31 (tubulações).",
      },
      {
        code: "ABNT NBR 6123:2023 · NBR 8800 · Análise FEA",
        detail:
          "Memórias de cálculo estrutural (ELU e ELS), ações de vento, análise estática e modal em elementos finitos e emissão de quadro de cargas e reações nas bases.",
      },
      {
        code: "Resolução CONFEA nº 1.137/2023",
        detail:
          "Anotação de Responsabilidade Técnica (ART) registrada no CREA-MG para projetos, memórias de cálculo e fabricação de caldeiraria pesada.",
      },
    ],
    services: [
      {
        title: "Fabricação de Spools em Aço Carbono, Liga, Inox e PEAD",
        detail:
          "Produção seriada e sob desenho em pipe shop (2\" a 38\") com acervo de 9 faixas RQPS/EPS (P11, P5, P9, Inox 304L/317L/347, A106 Gr. B, A333 Gr. 6 e Super Austenítico) e fusão de PEAD sob ASME B31 e ASME Seção IX.",
      },
      {
        title: "Caldeiraria Pesada, Equipamentos de Processo e Skids Modulares",
        detail:
          "Fabricação e recuperação de tanques, filtros, lavadores de gases, trocadores, vasos de pressão, dutos e integração completa de skids modulares industriais (estrutura, tubulação, equipamentos e instrumentação) conforme ASME Seção VIII e NR-13.",
      },
      {
        title: "Soluções Completas em PRFV (Compósitos)",
        detail:
          "Desenvolvimento, fabricação sob medida, laminação estrutural, reparos e montagem in loco de equipamentos, tubulações, conexões e plataformas em PRFV com alta resistência química e mecânica para plantas químicas e de fertilizantes.",
      },
      {
        title: "Planejamento, Engenharia Estrutural (FEA) e Engenharia Reversa",
        detail:
          "Gerenciamento do ciclo de vida do projeto, memórias de cálculo estrutural (ELU/ELS), análise estática/modal em elementos finitos (CAD 3D), ações de vento (ABNT NBR 6123:2023), quadro de reações nas bases e nacionalização de equipamentos.",
      },
      {
        title: "Retrofit Industrial e Adequação Normativa",
        detail:
          "Modernização estrutural e de processo de ativos existentes, adequação integral às normas atuais (ASME, AWS, ABNT e NRs) e extensão de vida útil operacional.",
      },
      {
        title: "Controle de Qualidade, END, Metrologia RBC e Data Book",
        detail:
          "Inspetores qualificados ABENDI/FBTS/ABRACO, instrumentos calibrados na Rede RBC, ensaios não destrutivos (LP, PM, Ultrassom, Estanqueidade e Radiografia), emissão de ART (CONFEA nº 1.137/2023) e Data Book completo.",
      },
    ],
    deliverables: [
      "Mais de 4.984 toneladas de spools documentados em grandes contratos",
      "Qualificação de soldagem, brasagem e fusão plástica atualizada para ASME Seção IX (ed. 2025)",
      "Memórias de cálculo estrutural FEA, quadro de cargas nas bases e emissão de ART",
      "Experiência comprovada em refinarias (REGAP, RPBC, REVAP) e terminais (TECAB)",
    ],
    featuredMetric: {
      value: "4.984 t",
      label: "Em spools fabricados nos contratos documentados",
    },
    quoteValue: "MOD-02 // CALDEIRARIA & INDUSTRIAL",
  },
  {
    slug: "manutencao",
    name: "Técnica Brasil - MG Manutenção",
    shortName: "Manutenção",
    tagline: "Paradas programadas, manutenção preventiva, preditiva e disponibilidade de ativos",
    summary:
      "Especializada em garantir a continuidade operacional de grandes plantas industriais. Mobilizamos equipes multidisciplinares qualificadas para paradas gerais programadas, intervenções críticas de caldeiras, vasos, tubulações e equipamentos rotativos.",
    heroImage: "/media/obras/obra-05-inspecao-dimensional.jpg",
    heroImageAlt: "Inspeção dimensional e manutenção técnica em tubulações industriais",
    cnaes: [
      "33.11-2-00 — Manutenção e reparação de tanques, reservatórios e caldeiras",
      "33.14-7-04 — Manutenção e reparação de compressores",
      "78.20-5-00 — Locação de mão de obra técnica qualificada",
    ],
    standards: ["NR-12", "NR-13", "NR-18", "NR-33", "NR-35", "ISO 9001"],
    services: [
      {
        title: "Paradas Gerais Industriais (Caldeiraria e PRFV)",
        detail:
          "Planejamento de histograma, mobilização ágil e execução integrada de manutenção mecânica, caldeiraria, laminação e reparos em PRFV e tubulações dentro de janelas críticas com meta de zero acidentes.",
      },
      {
        title: "Manutenção Preventiva e Preditiva",
        detail:
          "Rotinas estruturadas de inspeção, substituição programada de componentes de desgaste e diagnóstico de integridade de ativos.",
      },
      {
        title: "Reparação de Compressores e Caldeiras",
        detail:
          "Revisão geral, recuperação de componentes críticos, substituição de trechos tubulares e testes hidrostáticos com emissão de relatórios.",
      },
      {
        title: "Equipes Residentes e Apoio Operacional",
        detail:
          "Alocação de técnicos, caldeireiros, soldadores, mecânicos e supervisores habilitados em todas as NRs para suporte contínuo em planta.",
      },
    ],
    deliverables: [
      "Atuação comprovada em paradas de refinarias como REVAP e REGAP",
      "Mobilização rápida com controle rigoroso de segurança e APR",
      "Foco na redução do tempo de indisponibilidade dos equipamentos",
    ],
    featuredMetric: {
      value: "+1.032.000",
      label: "Homens-Hora (H/H) executados com disciplina operacional",
    },
    quoteValue: "MOD-03 // MANUTENÇÃO INDUSTRIAL",
  },
  {
    slug: "mecanica",
    name: "Técnica Brasil - MG Mecânica",
    shortName: "Mecânica",
    tagline: "Usinagem de precisão, tornearia, soldagem especial e montagens mecânicas",
    summary:
      "Divisão focada em fabricação e recuperação dimensional de peças mecânicas complexas, usinagem pesada, tratamento superficial de metais, alinhamento de conjuntos motrizes e montagem de equipamentos industriais.",
    heroImage: "/media/obras/obra-03-vaso-junta-21.jpg",
    heroImageAlt: "Soldagem e controle de junta em tubulação industrial junto a vaso de pressão",
    officialLogo: "/media/logo-engenharia-mecanica.jpg",
    cnaes: [
      "25.39-0-01 — Serviços de usinagem, tornearia e solda",
      "25.39-0-02 — Serviços de tratamento e revestimento em metais",
      "33.21-0-00 — Instalação de máquinas e equipamentos industriais",
    ],
    standards: ["ISO 2768", "ASME Sec. IX (ed. 2025)", "ASME B31", "AWS D1.1", "NR-12", "CONFEA 1.137/2023"],
    services: [
      {
        title: "Usinagem e Tornearia de Precisão",
        detail:
          "Fabricação de eixos, flanges especiais, buchas, mancais, engrenagens e conjuntos mecânicos com tolerâncias centesimais.",
      },
      {
        title: "Engenharia Reversa e Nacionalização de Peças",
        detail:
          "Levantamento dimensional de precisão, redimensionamento técnico, fabricação e recuperação por soldagem especial ou revestimentos anti-desgaste para nacionalização de componentes críticos.",
      },
      {
        title: "Montagem e Alinhamento de Equipamentos",
        detail:
          "Instalação de bombas, redutores, transportadores, britadores e conjuntos rotativos com alinhamento preciso e comissionamento.",
      },
      {
        title: "Metrologia Rastreada (Rede RBC) e Controle Dimensional",
        detail:
          "Verificação metrológica com instrumentos calibrados em laboratórios credenciados pela Rede RBC em todas as etapas de usinagem e montagem, assegurando intercambiabilidade perfeita em campo.",
      },
    ],
    deliverables: [
      "Controle dimensional rigoroso com tolerância de ±0,01 mm",
      "Rastreabilidade de juntas soldadas e procedimentos qualificados",
      "Integração direta entre oficina mecânica e equipes de campo",
    ],
    featuredMetric: {
      value: "±0,01 mm",
      label: "Padrão de precisão dimensional em usinagem",
    },
    quoteValue: "MOD-01 // USINAGEM & MECÂNICA",
  },
  {
    slug: "eletrica",
    name: "Técnica Brasil - MG Elétrica",
    shortName: "Elétrica",
    tagline: "Instalações elétricas industriais, subestações, força, comando e adequação NR-10",
    summary:
      "Engenharia elétrica aplicada a ambientes industriais de média e baixa tensão. Executamos infraestrutura de cabos, montagem de painéis, interligação de motores, iluminação fabril e manutenção elétrica corretiva e preventiva.",
    heroImage: "/media/obras/obra-04-plataforma-tubulacao.jpg",
    heroImageAlt: "Infraestrutura eletromecânica e suportação industrial em planta",
    officialLogo: "/media/logo-engenharia-eletrica.jpg",
    cnaes: [
      "43.21-5-00 — Instalação e manutenção elétrica",
      "33.21-0-00 — Instalação de máquinas e equipamentos industriais",
      "71.12-0-00 — Serviços de engenharia",
    ],
    standards: ["ABNT NBR 5410", "ABNT NBR 14039", "ABNT NBR 5419", "NR-10", "NR-12", "NR-35", "CONFEA 1.137/2023"],
    services: [
      {
        title: "Infraestrutura Elétrica Pesada",
        detail:
          "Montagem de eletrocalhas, leitos para cabos, eletrodutos galvanizados, lançamento e terminação de cabos de força e controle.",
      },
      {
        title: "Montagem de Painéis e CCMs",
        detail:
          "Instalação, interligação e comissionamento de Centros de Controle de Motores, quadros de distribuição e sistemas de proteção.",
      },
      {
        title: "Manutenção Elétrica Industrial",
        detail:
          "Inspeção termográfica, testes de isolação, revisão de acionamentos e suporte elétrico durante paradas programadas de planta.",
      },
      {
        title: "Aterramento, SPDA e Adequação NR-10",
        detail:
          "Sistemas de proteção contra descargas atmosféricas, malhas de aterramento industrial e adequação normativa de instalações.",
      },
    ],
    deliverables: [
      "Equipes habilitadas em NR-10 (Básico e SEP) e NR-35",
      "Comissionamento elétrico integrado à partida mecânica de linhas",
      "Documentação técnica as-built e responsabilidade técnica registrada",
    ],
    featuredMetric: {
      value: "NR-10 / SEP",
      label: "Conformidade integral em segurança elétrica industrial",
    },
    quoteValue: "MOD-04 // ELÉTRICA INDUSTRIAL",
  },
  {
    slug: "automacao",
    name: "Técnica Brasil - MG Automação",
    shortName: "Automação",
    tagline: "Instrumentação industrial, malhas de controle e integração de sistemas produtivos",
    summary:
      "Unidade voltada à modernização e confiabilidade de processos industriais, atuando na montagem de instrumentação de campo, interligação de válvulas e sensores, painéis de comando e comissionamento de malhas automatizadas.",
    heroImage: "/media/obras/obra-02-manifold-juntas.jpg",
    heroImageAlt: "Manifold industrial com válvulas, instrumentação de campo e linhas de processo",
    cnaes: [
      "43.21-5-00 — Instalação e manutenção elétrica",
      "33.21-0-00 — Instalação de máquinas e equipamentos industriais",
      "71.12-0-00 — Serviços de engenharia",
      "71.20-1-00 — Testes e análises técnicas",
    ],
    standards: ["ISA", "IEC 61131", "ABNT NBR ISO 13849", "NR-10", "NR-12", "ISO 9001"],
    services: [
      {
        title: "Montagem de Instrumentação de Campo",
        detail:
          "Instalação de transmissores de pressão, vazão, nível e temperatura, tubing em aço inox e válvulas de controle modulantes.",
      },
      {
        title: "Interligação de Redes e Painéis CLP",
        detail:
          "Cabeamento de instrumentação blindado, infraestrutura dedicada e conexão limpa a racks de CLPs, remotas e sistemas supervisórios.",
      },
      {
        title: "Testes de Malha e Comissionamento",
        detail:
          "Testes ponto a ponto, calibração de instrumentos, simulação de intertravamentos de segurança e acompanhamento de partida assistida.",
      },
      {
        title: "Retrofitting de Máquinas e Linhas",
        detail:
          "Atualização de sistemas de comando e adequação de dispositivos de segurança funcional conforme NR-12.",
      },
    ],
    deliverables: [
      "Integração fluida entre mecânica, elétrica e instrumentação",
      "Testes de malha documentados antes do start-up operacional",
      "Redução de falhas operacionais e maior previsibilidade de processo",
    ],
    featuredMetric: {
      value: "100%",
      label: "Testes de malha e comissionamento rastreados",
    },
    quoteValue: "MOD-05 // AUTOMAÇÃO & INSTRUMENTAÇÃO",
  },
  {
    slug: "civil",
    name: "Técnica Brasil - MG Civil",
    shortName: "Civil",
    tagline: "Infraestrutura fabril, bases de equipamentos pesados e obras de apoio industrial",
    summary:
      "Frente dedicada à preparação e adequação civil dentro de ambientes industriais ativos, viabilizando fundações para maquinário pesado, bases de tanques e piperacks, pisos de alta resistência e obras complementares integradas à montagem.",
    heroImage: "/media/fachada-industrial.jpg",
    heroImageAlt: "Infraestrutura civil e fachada da planta industrial em Araxá - MG",
    cnaes: [
      "71.12-0-00 — Serviços de engenharia",
      "71.20-1-00 — Testes e análises técnicas",
      "78.20-5-00 — Locação de mão de obra técnica qualificada",
    ],
    standards: [
      "ABNT NBR 6118",
      "ABNT NBR 6122",
      "ABNT NBR 8800",
      "ABNT NBR 6123:2023",
      "NR-18",
      "NR-35",
      "CONFEA 1.137/2023",
    ],
    services: [
      {
        title: "Bases e Fundações para Equipamentos",
        detail:
          "Execução de blocos de concreto armado, chumbadores de precisão e bases estruturais para máquinas rotativas, silos, lavadores e tanques industriais.",
      },
      {
        title: "Infraestrutura Fabril e Galpões",
        detail:
          "Pisos industriais de alta resistência a carga, canaletas técnicas, drenagem industrial, bacias de contenção e fechamentos.",
      },
      {
        title: "Interface Civil-Eletromecânica e Quadro de Cargas",
        detail:
          "Compatibilização direta entre quadros de cargas e reações nas bases (forças e momentos gerados em cálculo estrutural) e a execução de chumbadores e fundações, eliminando retrabalhos em obra.",
      },
      {
        title: "Adequações e Reformas em Plantas Ativas",
        detail:
          "Intervenções civis planejadas com isolamento de área, rigor de limpeza e conformidade total com normas de segurança industrial.",
      },
    ],
    deliverables: [
      "Coordenação unificada entre civil, estruturas metálicas e montagem",
      "Controle tecnológico de execução e conferência de chumbadores",
      "Operação segura em plantas industriais em pleno funcionamento",
    ],
    featuredMetric: {
      value: "360°",
      label: "Integração da fundação civil à partida eletromecânica",
    },
    quoteValue: "MOD-06 // CIVIL INDUSTRIAL",
  },
];

export function getDivisionBySlug(slug: string): DivisionData | undefined {
  return DIVISIONS.find((d) => d.slug === slug);
}
