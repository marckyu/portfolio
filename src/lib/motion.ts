export const spring = {
  selection: { type: "spring" as const, stiffness: 320, damping: 36, mass: 0.9 },
  press: { type: "spring" as const, stiffness: 420, damping: 34, mass: 0.8 },
  entrance: { type: "spring" as const, stiffness: 220, damping: 30, mass: 0.9 },
};

export const scale = { press: 0.97 };
export const blur = { icon: "blur(2px)" };

// Confident deceleration for authored arrivals (exponential ease-out).
export const ease = { expo: [0.16, 1, 0.3, 1] as const };

export const transition = {
  reveal: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  focal: { duration: 0.8, ease: ease.expo },
  rule: { duration: 0.7, ease: ease.expo },
  overlay: { duration: 0.2, ease: "easeOut" as const },
  sheet: { type: "spring" as const, stiffness: 320, damping: 32 },
  dismiss: { duration: 0.24, ease: "easeIn" as const },
};
