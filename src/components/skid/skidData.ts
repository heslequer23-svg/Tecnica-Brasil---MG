export type SkidLayerId =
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
    rangeStart: 0.0,
    rangeEnd: 0.14,
    jumpProgress: 0.1,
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
    rangeStart: 0.14,
    rangeEnd: 0.28,
    jumpProgress: 0.24,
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
    rangeStart: 0.28,
    rangeEnd: 0.44,
    jumpProgress: 0.39,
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
    rangeStart: 0.44,
    rangeEnd: 0.6,
    jumpProgress: 0.54,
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
    rangeStart: 0.6,
    rangeEnd: 0.74,
    jumpProgress: 0.69,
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
    rangeStart: 0.74,
    rangeEnd: 0.86,
    jumpProgress: 0.82,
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
    rangeStart: 0.86,
    rangeEnd: 1.01,
    jumpProgress: 0.96,
  },
];

export function getActiveSkidChapterIndex(progress: number): number {
  const p = Math.min(Math.max(progress, 0), 1);
  for (let i = SKID_CHAPTERS.length - 1; i >= 0; i--) {
    if (p >= SKID_CHAPTERS[i].rangeStart) return i;
  }
  return 0;
}
