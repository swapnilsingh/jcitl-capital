import type Lenis from "lenis";

// Module-level handle so non-React code can reach the active Lenis instance.
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};

export const getLenis = () => instance;
