/**
 * A 60% keyboard layout (ANSI) expressed as rows of key widths in units (1u =
 * one world unit). This is the single geometric source: keycaps, switches and
 * stabilizers all derive their positions from {@link KEYS}, so the layers stay
 * perfectly aligned when the board explodes.
 */

export interface KeyDef {
  id: string;
  /** Key centre X in world units (board centred on origin). */
  x: number;
  /** Key centre Z in world units (spacebar row nearest the camera). */
  z: number;
  /** Width in units. */
  w: number;
  /** Row index, 0 = number row (back) … 4 = spacebar row (front). */
  row: number;
  /** Accent (red) keycap — kept scarce: Esc and Enter only. */
  accent: boolean;
  /** Needs a stabilizer (keys ≥ 2u). */
  stab: boolean;
}

interface RawKey {
  w: number;
  accent?: boolean;
}

const o: RawKey = { w: 1 };

/** Row width specs — each row sums to exactly 15u. */
const ROWS: RawKey[][] = [
  // Row 0 — Esc 1 2 3 4 5 6 7 8 9 0 - =  Backspace(2)
  [{ w: 1, accent: true }, o, o, o, o, o, o, o, o, o, o, o, o, { w: 2 }],
  // Row 1 — Tab(1.5) Q W E R T Y U I O P [ ] \(1.5)
  [{ w: 1.5 }, o, o, o, o, o, o, o, o, o, o, o, o, { w: 1.5 }],
  // Row 2 — Caps(1.75) A S D F G H J K L ; '  Enter(2.25)
  [{ w: 1.75 }, o, o, o, o, o, o, o, o, o, o, { w: 2.25, accent: true }],
  // Row 3 — Shift(2.25) Z X C V B N M , . /  Shift(2.75)
  [{ w: 2.25 }, o, o, o, o, o, o, o, o, o, { w: 2.75 }],
  // Row 4 — Ctrl Win Alt (1.25 ×3)  Space(6.25)  Alt Fn Menu Ctrl (1.25 ×4)
  [{ w: 1.25 }, { w: 1.25 }, { w: 1.25 }, { w: 6.25 }, { w: 1.25 }, { w: 1.25 }, { w: 1.25 }, { w: 1.25 }],
];

const TOTAL_W = 15;
const ROW_PITCH = 1;

export const KEYS: KeyDef[] = ROWS.flatMap((row, r) => {
  let cursor = -TOTAL_W / 2;
  return row.map((k, i) => {
    const x = cursor + k.w / 2;
    cursor += k.w;
    return {
      id: `r${r}k${i}`,
      x,
      z: (r - 2) * ROW_PITCH,
      w: k.w,
      row: r,
      accent: !!k.accent,
      stab: k.w >= 2,
    };
  });
});

/** Keys that carry a stabilizer wire (Backspace, Enter, both Shifts, Space). */
export const STAB_KEYS = KEYS.filter((k) => k.stab);

/** Board footprint in world units, used for plate / pcb / case sizing. */
export const BOARD = {
  width: TOTAL_W,
  depth: ROWS.length * ROW_PITCH,
};
