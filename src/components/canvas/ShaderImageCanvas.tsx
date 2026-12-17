import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { scrollStore } from "../../lib/scrollStore";

interface ShaderImageCanvasProps {
  src: string;
  alt: string;
  mode: "hero" | "card";
  hovered?: boolean;
  objectPositionY?: number;
  className?: string;
}

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uHover;
  uniform float uMode;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float wave = sin(pos.x * 2.2 + uTime * 1.1) * cos(pos.y * 1.8 - uTime * 0.85);
    pos.z += wave * (uMode > 0.5 ? 0.028 * uHover : 0.012);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D uTexture;
  uniform float uTime;
  uniform float uHover;
  uniform float uVelocity;
  uniform vec2 uPointer;
  uniform float uPlaneAspect;
  uniform float uImageAspect;
  uniform float uObjectPositionY;
  uniform float uMode;

  vec2 getCoverUv(vec2 uv) {
    vec2 ratio = vec2(
      min(uPlaneAspect / max(uImageAspect, 0.001), 1.0),
      min(max(uImageAspect, 0.001) / uPlaneAspect, 1.0)
    );
    return vec2(
      uv.x * ratio.x + (1.0 - ratio.x) * 0.5,
      uv.y * ratio.y + (1.0 - ratio.y) * uObjectPositionY
    );
  }

  void main() {
    vec2 uv = getCoverUv(vUv);

    float dist = distance(vUv, uPointer * 0.5 + 0.5);
    float radial = smoothstep(0.65, 0.0, dist);
    float vel = clamp(abs(uVelocity) * 0.015, 0.0, 0.018);

    float waveAmp = uMode > 0.5
      ? (0.004 * uHover + vel * 0.65)
      : (0.0028 + 0.0045 * radial + vel * 0.45);

    vec2 displaced = uv;
    displaced.x += sin(uv.y * 7.0 + uTime * 1.25) * waveAmp;
    displaced.y += cos(uv.x * 6.0 - uTime * 1.05) * waveAmp * 0.7;

    // Subtle zoom on hover for editorial cards without CSS layout shift
    if (uMode > 0.5) {
      displaced = (displaced - 0.5) * (1.0 - uHover * 0.035) + 0.5;
    }

    vec4 color = texture2D(uTexture, clamp(displaced, 0.002, 0.998));

    // Keep hero portrait subtly sculpted with editorial contrast
    if (uMode < 0.5) {
      color.rgb *= 0.88;
    }

    gl_FragColor = color;
  }
`;

interface PlaneProps {
  src: string;
  mode: "hero" | "card";
  hovered: boolean;
  objectPositionY: number;
  onReady: () => void;
}

function ShaderPlane({ src, mode, hovered, objectPositionY, onReady }: PlaneProps) {
  const { viewport } = useThree();
  const meshRef = useRef<THREE.Mesh>(null);
  const textureRef = useRef<THREE.Texture | null>(null);
  const imageAspectRef = useRef(16 / 9);
  const hoverAmountRef = useRef(0);
  const pointerRef = useRef(new THREE.Vector2(0, 0));
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  const uniforms = useMemo(
    () => ({
      uTexture: { value: null as THREE.Texture | null },
      uTime: { value: 0 },
      uHover: { value: 0 },
      uVelocity: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPlaneAspect: { value: 16 / 9 },
      uImageAspect: { value: 16 / 9 },
      uObjectPositionY: { value: objectPositionY },
      uMode: { value: mode === "card" ? 1 : 0 },
    }),
    [mode, objectPositionY]
  );

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.load(src, (tex) => {
      if (!active) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;

      const img = tex.image as { width?: number; height?: number } | undefined;
      if (img?.width && img?.height) {
        imageAspectRef.current = img.width / img.height;
      }
      textureRef.current?.dispose();
      textureRef.current = tex;
      uniforms.uTexture.value = tex;
      uniforms.uImageAspect.value = imageAspectRef.current;
      onReadyRef.current();
    });

    return () => {
      active = false;
      textureRef.current?.dispose();
      textureRef.current = null;
    };
  }, [src, uniforms]);

  useEffect(() => {
    const mesh = meshRef.current;
    return () => {
      if (!mesh) return;
      mesh.geometry.dispose();
      if (Array.isArray(mesh.material)) {
        mesh.material.forEach((m) => m.dispose());
      } else {
        mesh.material.dispose();
      }
    };
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.1);
    uniforms.uTime.value += dt;
    uniforms.uPlaneAspect.value = viewport.width / Math.max(viewport.height, 0.001);

    hoverAmountRef.current = THREE.MathUtils.damp(
      hoverAmountRef.current,
      hovered ? 1 : 0,
      6.5,
      dt
    );
    uniforms.uHover.value = hoverAmountRef.current;
    uniforms.uVelocity.value = THREE.MathUtils.damp(
      uniforms.uVelocity.value,
      scrollStore.velocity,
      5,
      dt
    );

    pointerRef.current.x = THREE.MathUtils.damp(pointerRef.current.x, scrollStore.pointerX, 5, dt);
    pointerRef.current.y = THREE.MathUtils.damp(pointerRef.current.y, scrollStore.pointerY, 5, dt);
    uniforms.uPointer.value.copy(pointerRef.current);
  });

  if (!uniforms.uTexture.value) {
    return null;
  }

  return (
    <mesh ref={meshRef} scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1, 16, 16]} />
      <shaderMaterial
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        toneMapped={false}
      />
    </mesh>
  );
}

/**
 * Renders a photo with subtle mouse/scroll-reactive GLSL displacement when visible
 * and falls back cleanly to a crisp static `<img>` under reduced motion or before WebGL mounts.
 */
export function ShaderImageCanvas({
  src,
  alt,
  mode,
  hovered = false,
  objectPositionY = 0.5,
  className = "",
}: ShaderImageCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(mode === "hero");
  const [webglReady, setWebglReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "160px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const objectPositionPercent = `${Math.round((1 - objectPositionY) * 100)}%`;

  return (
    <div ref={containerRef} className={`relative overflow-hidden bg-[#141416] ${className}`}>
      <img
        src={src}
        alt={alt}
        decoding="async"
        style={{ objectPosition: `50% ${objectPositionPercent}` }}
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          webglReady && !reducedMotion ? "opacity-0" : "opacity-100"
        }`}
      />

      {!reducedMotion && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
            webglReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <Canvas
            dpr={[1, 1.75]}
            frameloop={inView ? "always" : "never"}
            camera={{ position: [0, 0, 1.5], fov: 45 }}
            gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
          >
            <ShaderPlane
              src={src}
              mode={mode}
              hovered={hovered}
              objectPositionY={objectPositionY}
              onReady={() => setWebglReady(true)}
            />
          </Canvas>
        </div>
      )}
    </div>
  );
}
