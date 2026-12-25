export interface WeldingProcedure {
  material: string;
  pNumber: string;
  processes: string;
  notes: string;
}

export const RQPS_EPS_PROCEDURES: WeldingProcedure[] = [
  {
    material: "Aço Carbono — ASTM A106 Gr. B",
    pNumber: "P-No. 1 x 1",
    processes: "GMAW (C.C.C. — Curto-Circuito Controlado), Arame Tubular (FCAW), Arco Submerso (SAW), TIG (GTAW) e Eletrodo Revestido (SMAW)",
    notes: "Com e sem Tratamento Térmico de Alívio de Tensões (TTAT)",
  },
  {
    material: "Aço Carbono Baixa Temperatura — ASTM A333 Gr. 6",
    pNumber: "P-No. 1 x 1",
    processes: "Arame Tubular (FCAW), Arco Submerso (SAW) e TIG (GTAW)",
    notes: "Serviço em baixa temperatura — com e sem TTAT",
  },
  {
    material: "Aço Liga — ASTM A335 Gr. P11",
    pNumber: "P-No. 4 x 4",
    processes: "Arco Submerso (SAW), Arame Tubular (FCAW) e TIG (GTAW)",
    notes: "Alta temperatura e serviço severo em processo",
  },
  {
    material: "Aço Liga — ASTM A335 Gr. P5",
    pNumber: "P-No. 5B x 5B",
    processes: "Arame Sólido MAG (GMAW), TIG (GTAW), Eletrodo Revestido (SMAW) e Arco Submerso (SAW)",
    notes: "Tubulações e equipamentos de processo em liga Cr-Mo",
  },
  {
    material: "Aço Liga — ASTM A335 Gr. P9",
    pNumber: "P-No. 5B x 5B",
    processes: "Arame Tubular (FCAW) e TIG (GTAW)",
    notes: "Alta resistência térmica e corrosiva em refinarias",
  },
  {
    material: "Aço Inoxidável — ASTM A312 TP 304L",
    pNumber: "P-No. 8 x 8",
    processes: "TIG (GTAW), Eletrodo Revestido (SMAW) e Arame Tubular (FCAW)",
    notes: "Resistência à corrosão intergranular em linhas de processo",
  },
  {
    material: "Aço Inoxidável — ASTM A312 TP 317L",
    pNumber: "P-No. 8 x 8",
    processes: "Arame Tubular (FCAW), TIG (GTAW) e Arco Submerso (SAW)",
    notes: "Ambientes químicos ácidos e agressivos",
  },
  {
    material: "Aço Inoxidável — ASTM A312 TP 347",
    pNumber: "P-No. 8 x 8",
    processes: "Arame Tubular (FCAW), TIG (GTAW) e Arco Submerso (SAW)",
    notes: "Inox estabilizado ao nióbio para altas temperaturas",
  },
  {
    material: "Liga Especial — Super Austenítico",
    pNumber: "P-No. 45 x 45",
    processes: "TIG (GTAW) e MIG (GMAW)",
    notes: "Corrosão extrema em plantas químicas e fertilizantes",
  },
];

export const WELDER_PROCESSES = [
  { code: "GTAW", name: "TIG — Tungsten Inert Gas" },
  { code: "GMAW", name: "MIG / MAG — Gas Metal Arc Welding" },
  { code: "FCAW", name: "AT — Arame Tubular (Flux-Cored)" },
  { code: "SAW", name: "AS — Arco Submerso" },
  { code: "SMAW", name: "ER — Eletrodo Revestido" },
  { code: "PEAD", name: "Fusão plástica de termoplásticos (ASME Seção IX — Parte QF)" },
  { code: "PRFV", name: "Laminação estrutural e compósitos (ASME RTP-1 / ABNT NBR 15708)" },
];

export const QUALIFIED_INSPECTORS = [
  "Inspetor de Soldagem N2",
  "Inspetor de Soldagem N1",
  "Inspetor de Fabricação N2",
  "Inspetor de Líquido Penetrante (LP) N2",
  "Inspetor de Partículas Magnéticas (PM) N2",
  "Inspetor de Ultrassom (US) N2",
  "Inspetor Dimensional N2",
  "Inspetor de Pintura N2",
  "Inspetor de Pintura N1",
  "Inspetor de Equipamentos",
  "Inspetor de Estanqueidade",
  "Inspetor de EVS (Exame Visual de Solda)",
];

export const SAFETY_PILLARS = [
  {
    title: "Conformidade com NRs",
    detail: "Atendimento rigoroso às NR-01, NR-10, NR-12, NR-13, NR-18, NR-33 e NR-35 em todas as frentes.",
  },
  {
    title: "PGR e PCMSO Rigorosos",
    detail: "Gestão ocupacional atualizada (PGR em substituição ao antigo PPRA) com monitoramento contínuo da saúde.",
  },
  {
    title: "Análise de Risco Operacional",
    detail: "APR e PT obrigatórias antes de cada intervenção crítica em oficina, campo ou parada programada.",
  },
  {
    title: "Treinamentos Constantes",
    detail: "Reciclagens periódicas técnicas e de segurança para equipes de caldeiraria, PRFV, usinagem e montagem.",
  },
  {
    title: "EPI / EPC de Alta Performance",
    detail: "Fornecimento, inspeção e controle rigoroso de equipamentos de proteção coletiva e individual certificados.",
  },
  {
    title: "Zero Acidentes em Paradas",
    detail: "A vida e a integridade de nossa equipe e clientes estão acima de qualquer prazo ou meta de produção.",
  },
];
