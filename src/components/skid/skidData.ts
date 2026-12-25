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
  autoStart: number;
  autoEnd: number;
}

export const SKID_CYCLE_SECONDS = 26;

export const SKID_CHAPTERS: SkidChapter[] = [
  {
    id: "opening",
    step: "00",
    tag: "TÉCNICA BRASIL - MG · ARAXÁ",
    title: "Solidez estrutural e rigor técnico em cada operação.",
    summary:
      "Seis engenharias integradas sob uma única gestão técnica — civil, estrutura/PRFV, spools, mecânica, automação e elétrica.",
    standard: "ASME · AWS · ABNT · NRs · +1M H/H",
    metric: "+30 ANOS · 4.984 T",
    href: "/contato",
    ctaLabel: "Solicitar Cotação",
    autoStart: 0.68,
    autoEnd: 0.8,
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
    autoStart: 0.0,
    autoEnd: 0.11,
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
    autoStart: 0.11,
    autoEnd: 0.22,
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
    autoStart: 0.22,
    autoEnd: 0.34,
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
    autoStart: 0.34,
    autoEnd: 0.46,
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
    autoStart: 0.46,
    autoEnd: 0.57,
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
    autoStart: 0.57,
    autoEnd: 0.68,
  },
  {
    id: "exploded",
    step: "07",
    tag: "ENGENHARIA INTEGRADA // 360°",
    title: "Vista Explodida do Skid Modular",
    summary:
      "Visualização das seis disciplinas separadas nos eixos ortogonais — da fundação civil ao painel CCM.",
    standard: "CONFEA 1.137/2023 · Data Book",
    metric: "Ponto único de ART",
    href:
      "/contato?especialidade=" +
      encodeURIComponent("ESCOPO INTEGRADO — MÚLTIPLAS ESPECIALIDADES"),
    ctaLabel: "Cotar escopo integrado",
    autoStart: 0.8,
    autoEnd: 1.0,
  },
];

export function getAutoChapterIndex(progress: number): number {
  const t = Math.min(Math.max(progress, 0), 0.9999);
  for (let i = 0; i < SKID_CHAPTERS.length; i++) {
    const ch = SKID_CHAPTERS[i];
    if (t >= ch.autoStart && t < ch.autoEnd) return i;
  }
  return 7;
}
