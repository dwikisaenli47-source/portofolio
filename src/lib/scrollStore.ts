export interface ScrollStore {
  progress: number;
  velocity: number;
  pointerX: number;
  pointerY: number;
  reducedMotion: boolean;
}

type PauseHandler = (paused: boolean) => void;

let pauseHandler: PauseHandler | null = null;

/**
 * Shared mutable store read inside R3F `useFrame` and GSAP callbacks so
 * 60 FPS scroll and pointer telemetry never trigger React re-renders.
 */
export const scrollStore: ScrollStore = {
  progress: 0,
  velocity: 0,
  pointerX: 0,
  pointerY: 0,
  reducedMotion: false,
};

export function registerLenisPauseHandler(handler: PauseHandler | null): void {
  pauseHandler = handler;
}

export function setLenisPaused(paused: boolean): void {
  pauseHandler?.(paused);
}
