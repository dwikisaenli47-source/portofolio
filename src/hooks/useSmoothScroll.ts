import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { registerLenisPauseHandler, scrollStore } from "../lib/scrollStore";

gsap.registerPlugin(ScrollTrigger);

function updateProgressFromScroll(scrollY: number, limit: number, velocity = 0): void {
  const safeLimit = limit > 0 ? limit : 1;
  scrollStore.progress = Math.min(Math.max(scrollY / safeLimit, 0), 1);
  scrollStore.velocity = velocity;
}

/**
 * Synchronizes Lenis smooth scroll with GSAP ScrollTrigger & ticker and tracks
 * pointer coordinates in `scrollStore` without triggering React re-renders.
 */
export function useSmoothScroll(): void {
  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;
    let mounted = true;

    const refreshTriggers = (): void => {
      if (mounted) ScrollTrigger.refresh();
    };

    const handleNativeScroll = (): void => {
      const limit = document.documentElement.scrollHeight - window.innerHeight;
      updateProgressFromScroll(window.scrollY, limit, 0);
    };

    const handlePointerMove = (e: PointerEvent): void => {
      if (scrollStore.reducedMotion) {
        scrollStore.pointerX = 0;
        scrollStore.pointerY = 0;
        return;
      }
      scrollStore.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollStore.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const teardownScroll = (): void => {
      registerLenisPauseHandler(null);
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
        tickerCallback = null;
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
      window.removeEventListener("scroll", handleNativeScroll);
    };

    const setupScroll = (): void => {
      teardownScroll();
      scrollStore.reducedMotion = motionQuery.matches;

      if (motionQuery.matches) {
        scrollStore.pointerX = 0;
        scrollStore.pointerY = 0;
        handleNativeScroll();
        window.addEventListener("scroll", handleNativeScroll, { passive: true });
        return;
      }

      lenis = new Lenis({
        autoRaf: false,
        lerp: 0.085,
        anchors: true,
      });

      registerLenisPauseHandler((paused) => {
        if (!lenis) return;
        if (paused) lenis.stop();
        else lenis.start();
      });

      lenis.on("scroll", (e) => {
        ScrollTrigger.update();
        updateProgressFromScroll(e.scroll, e.limit, e.velocity);
      });

      tickerCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
      handleNativeScroll();
      ScrollTrigger.refresh();
    };

    setupScroll();
    document.fonts?.ready.then(refreshTriggers);
    window.addEventListener("load", refreshTriggers);
    motionQuery.addEventListener("change", setupScroll);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      mounted = false;
      teardownScroll();
      window.removeEventListener("load", refreshTriggers);
      motionQuery.removeEventListener("change", setupScroll);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);
}
