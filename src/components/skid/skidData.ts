export type SkidLayerId =
  | "opening"
  | "civil"
  | "estrutura"
  | "spools"
  | "mecanica"
  | "automacao"
  | "eletrica"
  | "exploded";

export interface SkidChapter {
  id: SkidLayerId;
  step: string;
  tag: string;
  title: string;
  summary: string;
  standard: string;
  metric: string;
  href: string;
  ctaLabel: string;
  rangeStart: number;
  rangeEnd: number;
  jumpProgress: number;
}

export const SKID_CHAPTERS: SkidChapter[] = [
  {
    id: "opening",
    step: "00",
    tag: "TÉCNICA BRASIL - MG · ARAXÁ",
    title: "Solidez estrutural e rigor técnico em cada operação.",
    summary:
      "Mais de 30 anos em caldeiraria pesada, spools, PRFV, usinagem, manutenção, automação, elétrica e civil. Role para desmontar por disciplina.",
    standard: "ASME · AWS · ABNT · NRs · +1M H/H",
    metric: "+30 ANOS · 4.984 T",
    href: "/contato",
    ctaLabel: "Solicitar Cotação",
    rangeStart: 0.0,
    rangeEnd: 0.14,
    jumpProgress: 0.0,
  },
  {
    id: "civil",
    step: "01",
    tag: "MOD-06 // CIVIL INDUSTRIAL",
    title: "Base e Fundação de Precisão",
    summary:
      "Bloco em concreto armado com chumbadores posicionados conforme quadro de cargas e reações estruturais.",
    standard: "ABNT NBR 6118 · NBR 6122",
    metric: "Tolerância de ancoragem",
    href: "/divisoes/civil",
    ctaLabel: "Ver unidade Civil",
    rangeStart: 0.14,
    rangeEnd: 0.27,
    jumpProgress: 0.24,
  },
  {
    id: "estrutura",
    step: "02",
    tag: "MOD-02 // ESTRUTURA & PRFV",
    title: "Pórtico Metálico e Deck PRFV",
    summary:
      "Vigas H estruturais, contraventamentos, pipe rack e plataforma em grade antiderrapante GI-38-38.",
    standard: "ABNT NBR 8800 · NBR 15708",
    metric: "Cálculo FEA ELU / ELS",
    href: "/divisoes/industrial#catalogo-prfv",
    ctaLabel: "Ver catálogo PRFV",
    rangeStart: 0.27,
    rangeEnd: 0.4,
    jumpProgress: 0.37,
  },
  {
    id: "spools",
    step: "03",
    tag: "MOD-02 // SPOOLS & TUBULAÇÕES",
    title: "Spools, Curvas e Flanges Parafusados",
    summary:
      "Headers de grande diâmetro, bypass e juntas flangeadas rastreadas em aço carbono, liga, inox e PEAD.",
    standard: "ASME Sec. IX (2025) · B31",
    metric: "4.984 t documentadas",
    href: "/divisoes/industrial",
    ctaLabel: "Ver unidade Industrial",
    rangeStart: 0.4,
    rangeEnd: 0.54,
    jumpProgress: 0.5,
  },
  {
    id: "mecanica",
    step: "04",
    tag: "MOD-01 // MECÂNICA & MANUTENÇÃO",
    title: "Vaso, Mancal Rotativo e Válvulas",
    summary:
      "Vaso de pressão sobre selas, conjunto bomba/mancal de precisão e válvulas gaveta com montagem alinhada.",
    standard: "ASME Sec. VIII · ISO 2768",
    metric: "Usinagem ±0,01 mm",
    href: "/divisoes/mecanica",
    ctaLabel: "Ver unidade Mecânica",
    rangeStart: 0.54,
    rangeEnd: 0.67,
    jumpProgress: 0.63,
  },
  {
    id: "automacao",
    step: "05",
    tag: "MOD-05 // AUTOMAÇÃO & INSTRUMENTAÇÃO",
    title: "Rack de Manômetros e Transmissores",
    summary:
      "Bateria de instrumentos de pressão, válvulas modulantes e tubing inox integrados à malha de controle.",
    standard: "ISA · IEC 61131 · NR-12",
    metric: "Malhas 100% testadas",
    href: "/divisoes/automacao",
    ctaLabel: "Ver unidade Automação",
    rangeStart: 0.67,
    rangeEnd: 0.8,
    jumpProgress: 0.76,
  },
  {
    id: "eletrica",
    step: "06",
    tag: "MOD-04 // ELÉTRICA INDUSTRIAL",
    title: "Eletrocalha, Conduítes e Painel CCM",
    summary:
      "Infraestrutura de força e comando, interligação de motores, painel CCM e proteção contra descargas.",
    standard: "NBR 5410 · 14039 · NR-10/SEP",
    metric: "Energização integrada",
    href: "/divisoes/eletrica",
    ctaLabel: "Ver unidade Elétrica",
    rangeStart: 0.8,
    rangeEnd: 0.9,
    jumpProgress: 0.87,
  },
  {
    id: "exploded",
    step: "07",
    tag: "ENGENHARIA INTEGRADA // 360°",
    title: "Vista Explodida do Skid Modular",
    summary:
      "Seis divisões sob uma única gestão técnica — da fundação civil ao comissionamento eletromecânico.",
    standard: "CONFEA 1.137/2023 · Data Book",
    metric: "Ponto único de ART",
    href: "/contato?especialidade=" + encodeURIComponent("ESCOPO INTEGRADO — MÚLTIPLAS ESPECIALIDADES"),
    ctaLabel: "Cotar escopo integrado",
    rangeStart: 0.9,
    rangeEnd: 1.01,
    jumpProgress: 0.97,
  },
];

export function getActiveSkidChapterIndex(progress: number): number {
  const p = Math.min(Math.max(progress, 0), 1);
  for (let i = SKID_CHAPTERS.length - 1; i >= 0; i--) {
    if (p >= SKID_CHAPTERS[i].rangeStart) return i;
  }
  return 0;
}
