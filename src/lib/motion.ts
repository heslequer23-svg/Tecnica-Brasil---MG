export const MECHANICAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MECHANICAL_TRANSITION = {
  duration: 0.45,
  ease: MECHANICAL_EASE,
};

export type ActiveSectionId =
  | "hero"
  | "quem-somos"
  | "divisoes"
  | "especialidades"
  | "setores"
  | "obras"
  | "contato"
  | "privacidade"
  | "termos";

export type EmblemFocusPart = "all" | "core" | "rotor" | "gear";
