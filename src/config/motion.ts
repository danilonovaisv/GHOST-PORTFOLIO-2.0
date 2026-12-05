export const GHOST_EASE = [0.22, 1, 0.36, 1] as const;
export const GHOST_EASE_SOFT = [0.25, 1, 0.5, 1] as const;
export const GHOST_EASE_HEAVY = [0.43, 0.13, 0.23, 0.96] as const;
export const GHOST_EASE_AMBIENT = [0.17, 0.55, 0.55, 1] as const;
export const GHOST_SPRING_DEFAULT = { damping: 15, stiffness: 120 } as const;
export const GHOST_SPRING_MOMENTUM = { damping: 10, stiffness: 150 } as const;

export const GHOST_DURATIONS = {
  micro: 0.16,
  fast: 0.22,
  modal: 0.5,
  reveal: 0.8,
  atmosphere: 1.5,
} as const;
