export interface DivisionGalleryItem {
  title: string;
  caption: string;
  image: string;
  alt: string;
  orientation?: "landscape" | "portrait";
}

export interface PrfvProductSpec {
  code: string;
  name: string;
  subtitle: string;
  image: string;
  alt: string;
  dimensions: string;
  thickness: string;
  mesh: string;
  finish: string;
  application: string;
}

export const PRFV_CATALOG_PRODUCTS: PrfvProductSpec[] = [
  {
    code: "GI-38-38 // GRADIL",
    name: "Gradil de Piso em PRFV — Modelo GI-38-38",
    subtitle: "Placa moldada de alta resistência química e mecânica",
    image: "/media/prfv/gradil-prfv-gi-38-38.jpg",
    alt: "Desenho técnico isométrico do Gradil de Piso em PRFV Modelo GI-38-38 com dimensões 2000 x 1000 x 38 mm e malha 38 x 38 mm",
    dimensions: "2.000 mm x 1.000 mm",
    thickness: "38 mm",
    mesh: "38 x 38 mm",
    finish: "Corpo preto com camada antiderrapante em quartzo amarelo segurança na face superior",
    application:
      "Plataformas operacionais, passarelas, canaletas e áreas sujeitas a agentes químicos corrosivos (plantas químicas, fertilizantes, mineração e saneamento).",
  },
  {
    code: "GI-38-38 // DEGRAU",
    name: "Degrau de Escada em PRFV — Modelo GI-38-38",
    subtitle: "Degrau estrutural em fibra de vidro com sinalização frontal",
    image: "/media/prfv/degrau-prfv-gi-38-38.jpg",
    alt: "Desenho técnico isométrico do Degrau de Escada em PRFV Modelo GI-38-38 com dimensões 1000 x 280 x 38 mm, malha 38 x 38 mm e espelho frontal amarelo",
    dimensions: "1.000 mm x 280 mm",
    thickness: "38 mm",
    mesh: "38 x 38 mm",
    finish: "Corpo preto com quartzo amarelo segurança na face superior e no espelho frontal",
    application:
      "Escadas industriais de acesso com alta visibilidade de degrau, resistência à corrosão, isolamento elétrico e segurança antiderrapante.",
  },
];

export interface DivisionData {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  summary: string;
  heroImage: string;
  heroImageAlt: string;
  heroImageFit?: "cover" | "contain";
  heroImagePosition?: "center" | "top";
  officialLogo?: string;
  fieldGallery?: DivisionGalleryItem[];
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
    fieldGallery: [
      {
        title: "Tanque Industrial em PRFV — Vista Aérea de Teto Nervurado",
        caption:
          "Fabricação em PRFV (fibra de vidro) de grande diâmetro com teto cônico estrutural de nervuras radiais, domo central e bocais flangeados sob ASME RTP-1 / ABNT NBR 15708.",
        image: "/media/prfv/tanque-prfv-vista-aerea.jpg",
        alt: "Vista aérea superior de tanque industrial azul em PRFV com nervuras estruturais radiais no teto cônico e bocais flangeados",
        orientation: "landscape",
      },
      {
        title: "Costado Monolítico e Acabamento em Gelcoat Industrial",
        caption:
          "Estrutura monolítica em compósito PRFV com alta resistência química e mecânica, bocais laterais e superiores laminados sob medida para plantas químicas e de fertilizantes (imagem institucional tratada).",
        image: "/media/prfv/tanque-prfv-costado-nervuras.jpg",
        alt: "Tanque industrial em PRFV azul com costado monolítico, teto nervurado e equipe uniformizada com capacetes e EPIs em pátio",
        orientation: "landscape",
      },
      {
        title: "Linhas Aéreas de Processo com Jaquetamento em Alumínio",
        caption:
          "Tubulações curvas de grande porte integradas a pipe rack misto em aço e concreto, com isolamento térmico acabado em chapa de alumínio.",
        image: "/media/obras/obra-06-tubulacao-isolamento.jpg",
        alt: "Tubulações aéreas curvas de grande diâmetro com isolamento térmico e jaquetamento em alumínio sobre pipe rack industrial",
        orientation: "landscape",
      },
    ],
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
        title: "Controle de Qualidade, END, Bunker Próprio e Metrologia RBC",
        detail:
          "Inspetores qualificados ABENDI/FBTS/ABRACO, laboratório de metrologia calibrado na Rede RBC, ensaios não destrutivos (LP, PM, Ultrassom, Estanqueidade e Gamagrafia/Radiografia com Bunker Próprio), emissão de ART (CONFEA nº 1.137/2023) e Data Book completo.",
      },
    ],
    deliverables: [
      "Mais de 4.984 toneladas de spools documentados em grandes contratos",
      "Qualificação de soldagem, brasagem e fusão plástica atualizada para ASME Seção IX (ed. 2025)",
      "Memórias de cálculo estrutural FEA, quadro de cargas nas bases e emissão de ART",
      "Experiência comprovada em refinarias, terminais de óleo e gás, unidades petroquímicas e estaleiros",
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
    heroImage: "/media/divisoes/manutencao-inspecao-campo.jpg",
    heroImageAlt:
      "Inspetor de manutenção com uniforme azul-marinho Técnica Brasil - MG, capacete branco com jugular, óculos e luvas de proteção realizando conferência dimensional em tubulação flangeada",
    heroImagePosition: "top",
    fieldGallery: [
      {
        title: "Ajuste de Folga Radial em Rolamentos e Mancais",
        caption:
          "Conferência rigorosa de folga interna com calibre de lâminas na montagem de conjuntos rotativos durante intervenções e paradas programadas (imagem ilustrativa institucional).",
        image: "/media/divisoes/mecanica-inspecao-rolamento-mancal.jpg",
        alt: "Inspeção de folga radial em rolamento autocompensador de rolos montado em mancal azul-marinho com mãos protegidas por luvas",
        orientation: "landscape",
      },
      {
        title: "Inspeção Dimensional em Tubulações Industriais",
        caption:
          "Controle geométrico em campo com esquadro, trena e EPIs completos para montagem sem retrabalho nas janelas de parada (imagem ilustrativa institucional).",
        image: "/media/divisoes/manutencao-inspecao-campo.jpg",
        alt: "Inspetor uniformizado com luvas de proteção e capacete verificando spool flangeado com esquadro combinado e trena",
        orientation: "landscape",
      },
    ],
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
      "Atuação comprovada em paradas programadas de refinarias e plantas industriais de grande porte",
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
    fieldGallery: [
      {
        title: "Usinagem Pesada em Mandrilhadora / Fresadora de Grande Porte",
        caption:
          "Faceamento e usinagem de precisão de bases e conjuntos estruturais pesados em oficina mecânica com controle dimensional rastreado (imagem ilustrativa institucional).",
        image: "/media/divisoes/mecanica-mandrilhadora-pesada.jpg",
        alt: "Mandrilhadora e fresadora pesada CNC usinando base metálica industrial em oficina moderna",
        orientation: "landscape",
      },
      {
        title: "Montagem de Rolamentos e Verificação de Folga em Mancais",
        caption:
          "Instalação de rolamentos autocompensadores de rolos com medição de folga radial por calibre de lâminas e alinhamento de conjuntos rotativos (imagem ilustrativa institucional).",
        image: "/media/divisoes/mecanica-inspecao-rolamento-mancal.jpg",
        alt: "Verificação de folga radial em rolamento de rolos montado em mancal bipartido azul-marinho com mãos enluvadas",
        orientation: "landscape",
      },
    ],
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
    heroImage: "/media/divisoes/eletrica-inspecao-painel.jpg",
    heroImageAlt:
      "Engenheiro eletricista com uniforme azul-marinho NR-10 da Técnica Brasil - MG, capacete branco com jugular, óculos e luvas isolantes realizando medição em painel elétrico industrial",
    heroImagePosition: "top",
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
    heroImage: "/media/divisoes/automacao-scada-cip.jpg",
    heroImageAlt:
      "Ilustração técnica em alta definição do sistema supervisório SCADA Central CIP-2 com rotas automatizadas, tanques, válvulas, bombas e transmissores de processo",
    heroImageFit: "contain",
    fieldGallery: [
      {
        title: "Instrumentação de Campo e Manifolds de Processo",
        caption:
          "Montagem de transmissores, válvulas de controle, tubing em aço inox e interligação completa de linhas industriais.",
        image: "/media/obras/obra-02-manifold-juntas.jpg",
        alt: "Manifold industrial com válvulas e linhas de processo",
        orientation: "landscape",
      },
    ],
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
    heroImage: "/media/divisoes/civil-fundacao-chumbadores.jpg",
    heroImageAlt: "Armadura de bloco de fundação em concreto armado com 4 chumbadores roscados de precisão e chapas de ancoragem",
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
