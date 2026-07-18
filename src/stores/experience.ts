import { create } from "zustand";
import type { PartSlug } from "@/lib/phases";

interface ExperienceState {
  /** Slug of the keyboard layer currently hovered in the 3D scene, or null. */
  hoveredSlug: PartSlug | null;
  setHovered: (slug: PartSlug | null) => void;
  /** True when the user prefers reduced motion — disables pin/scrub and shows a static exploded view. */
  reducedMotion: boolean;
  setReducedMotion: (value: boolean) => void;
}

export const useExperience = create<ExperienceState>((set) => ({
  hoveredSlug: null,
  setHovered: (slug) => set({ hoveredSlug: slug }),
  reducedMotion: false,
  setReducedMotion: (value) => set({ reducedMotion: value }),
}));
