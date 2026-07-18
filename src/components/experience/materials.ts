/**
 * The 3D scene's colour truth. The page chrome is near-achromatic (Linear dark
 * tokens); all the colour lives on the keyboard so the model reads as the hero.
 * Values are hand-picked to give each material a distinct, physically plausible
 * look under the studio light rig (see Scene.tsx).
 */
export const PALETTE = {
  accent: "#ff6363", // Raycast red — hover highlight + scarce accent caps

  keycap: "#e8e4dc", // warm off-white PBT
  keycapAccent: "#ff6363", // Esc / Enter
  keycapSide: "#d8d3c8",

  switchHousing: "#2a2d33", // smoked charcoal top housing
  switchBase: "#1c1e22",
  switchStem: "#ff6363", // red cross-stem

  stabHousing: "#c9cbcf",
  stabWire: "#c8a94a", // gold wire

  plate: "#b8974a", // brushed brass — the metallic "wow" layer

  gasket: "#7c4a44", // soft dark red-brown poron

  pcb: "#141619", // matte near-black board
  pcbDot: "#ff6363", // emissive component dots
  pcbPad: "#3f6b53", // subtle solder-mask green

  foam: "#1b1d21", // charcoal case foam

  caseBody: "#22252b", // charcoal anodized aluminium
  caseRim: "#2c3037",
} as const;
