"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  useGLTF,
  useProgress,
} from "@react-three/drei";
import * as THREE from "three";
import ModelControls, { type ZoomCommand } from "@/components/virtual-wardrobe/ModelControls";
import { applyRecolor, getRecolorPlan } from "@/lib/avatar/recolor";

export interface BridalAvatarProps {
  /** Public URL of the GLB to load. Defaults to the configured bridal avatar. */
  url?: string;
  /** Target full-body height in metres. The model is auto-scaled to this. */
  targetHeight?: number;
  /** Base yaw (radians) applied to the model, e.g. Math.PI if it faces away. */
  rotationY?: number;
  /** Sizing class for the wrapping element. Defaults to fill its parent. */
  className?: string;
  /** Render the built-in progress overlay. Disable if the host shows its own. */
  showLoader?: boolean;
  /** Target azimuth (radians) for smooth camera preset transitions. */
  targetAzimuth?: number;
  /** Bumped on every pose click so re-selecting the same view re-applies. */
  targetNonce?: number;
  /** Enables continuous slow turntable rotation. */
  autoRotate?: boolean;
  /** Imperative zoom command from an external toolbar. */
  zoomCommand?: ZoomCommand | null;
  /** Fired smoothly as the azimuth changes (radians). */
  onAngleChange?: (radians: number) => void;
  /**
   * Live outfit colour. Applied to the dress regions of the baked atlas
   * texture in real time; `null` keeps the original texture untouched.
   */
  dressHex?: string | null;
  /**
   * Live skin tone. Applied to face/neck/arm regions only — hair, eyes,
   * lips, jewellery and the dress keep their original pixels.
   */
  skinHex?: string | null;
  /** Called if the GLB fails to load (in addition to the built-in fallback). */
  onError?: () => void;
  /** Extra scene content rendered alongside the avatar (garments, accessories). */
  children?: React.ReactNode;
}

/** Tag key marking materials already isolated for avatar recolouring. */
const RECOLOR_TAG = "__bridalRecolor";

interface RecolorSurface {
  material: THREE.MeshStandardMaterial;
  originalMap: THREE.Texture | null;
}

/**
 * Collects (and on first touch isolates) the recolourable materials under
 * `root`. Materials are cloned exactly once and tagged with their original
 * map, so repeated effect runs — including StrictMode's double-invocation —
 * always resolve to the material actually mounted on the live mesh.
 */
function collectRecolorSurfaces(root: THREE.Object3D): RecolorSurface[] {
  const list: RecolorSurface[] = [];
  root.traverse((node) => {
    const mesh = node as THREE.Mesh;
    if (!mesh.isMesh) return;
    const src = mesh.material as THREE.Material | THREE.Material[];
    const isArray = Array.isArray(src);
    const mats = isArray ? src : [src];
    let replaced = false;
    const next = mats.map((m) => {
      const std = m as THREE.MeshStandardMaterial;
      if (!std.map) return m;
      const tag = std.userData[RECOLOR_TAG] as
        | { originalMap: THREE.Texture }
        | undefined;
      if (tag) {
        list.push({ material: std, originalMap: tag.originalMap });
        return std;
      }
      const cloned = std.clone() as THREE.MeshStandardMaterial;
      cloned.userData[RECOLOR_TAG] = { originalMap: std.map };
      replaced = true;
      list.push({ material: cloned, originalMap: std.map });
      return cloned;
    });
    if (replaced) {
      mesh.material = (isArray ? next : next[0]) as THREE.Material &
        THREE.Material[];
    }
  });
  return list;
}

/**
 * Loads and frames a single GLB bridal avatar for full-body 360° inspection.
 * Self-contained: owns its Canvas, lighting, shadows, orbit controls, loading
 * indicator, and error handling. Reusable in any R3F host or standalone.
 */
function FramedModel({
  url,
  targetHeight,
  rotationY,
  dressHex,
  skinHex,
}: {
  url: string;
  targetHeight: number;
  rotationY: number;
  dressHex: string | null;
  skinHex: string | null;
}) {
  const { scene } = useGLTF(url);

  // Clone so repeated mounts / hosts never mutate the shared cached scene.
  const { object, position, scale } = useMemo(() => {
    const clone = scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const s = size.y > 0 ? targetHeight / size.y : 1;
    // Feet to y = 0, geometric centre to the vertical axis.
    const pos: [number, number, number] = [
      -center.x * s,
      -box.min.y * s,
      -center.z * s,
    ];
    return { object: clone, position: pos, scale: s };
  }, [scene, targetHeight]);

  // NOTE: material isolation happens inside the recolour effect below, never
  // in render — `useMemo` factories must stay pure (React may invoke them
  // twice in Strict Mode, and the discarded invocation's `mesh.material`
  // assignment would persist, leaving the live mesh with a material the
  // effect never sees).

  const recolorRef = useRef<{
    canvas: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D;
    tex: THREE.CanvasTexture;
  } | null>(null);

  useEffect(
    () => () => {
      recolorRef.current?.tex.dispose();
      recolorRef.current = null;
    },
    []
  );

  useEffect(() => {
    // Isolate materials here (effect phase) so the list always matches the
    // material actually mounted on the live mesh.
    const surfaces = collectRecolorSurfaces(object);
    if (surfaces.length === 0) return;

    if (!dressHex && !skinHex) {
      // No customisation requested — restore the untouched original texture.
      const recolor = recolorRef.current;
      if (recolor) {
        for (const { material, originalMap } of surfaces) {
          material.map = originalMap;
          material.needsUpdate = true;
        }
        recolor.tex.dispose();
        recolorRef.current = null;
      }
      return;
    }

    let cancelled = false;
    (async () => {
      const originalMap = surfaces[0].originalMap;
      if (!originalMap?.image) return;
      const plan = await getRecolorPlan(originalMap.image as CanvasImageSource);
      if (cancelled || !plan) return;

      let recolor = recolorRef.current;
      if (!recolor) {
        const canvas = document.createElement("canvas");
        canvas.width = plan.width;
        canvas.height = plan.height;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        const tex = new THREE.CanvasTexture(canvas);
        // Mirror the GLB sampler so UVs, wrapping and colour space line up.
        tex.flipY = originalMap.flipY;
        tex.colorSpace = originalMap.colorSpace;
        tex.wrapS = originalMap.wrapS;
        tex.wrapT = originalMap.wrapT;
        tex.anisotropy = originalMap.anisotropy;
        tex.minFilter = originalMap.minFilter;
        tex.magFilter = originalMap.magFilter;
        tex.generateMipmaps = originalMap.generateMipmaps;
        recolor = { canvas, ctx, tex };
        recolorRef.current = recolor;
      }

      const out = applyRecolor(plan, dressHex, skinHex);
      if (!out) return;
      recolor.ctx.putImageData(out, 0, 0);
      recolor.tex.needsUpdate = true;
      for (const { material } of surfaces) {
        material.map = recolor.tex;
        material.needsUpdate = true;
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [dressHex, skinHex, object]);

  return (
    <group position={position} scale={scale} rotation={[0, rotationY, 0]}>
      <primitive object={object} />
    </group>
  );
}

function AvatarLoader() {
  const { active, progress, errors } = useProgress();
  if (!active && errors.length === 0) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none absolute inset-x-0 top-1/2 z-20 flex -translate-y-1/2 justify-center px-4"
    >
      <div className="border border-[#E9DFD2] bg-[#FDFBF7]/92 px-6 py-3.5 text-center backdrop-blur-sm">
        <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#641C32]">
          {errors.length > 0 ? "Unable to load 3D model asset" : "Loading bridal avatar"}
        </p>
        <p className="mt-1 text-[11px] tabular-nums text-[#7A726D]">
          {Math.round(progress)}%
        </p>
      </div>
    </div>
  );
}

class AvatarErrorBoundary extends React.Component<
  { onError?: () => void; children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#F4EEE4] px-6 text-center">
        <p className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#641C32]">
          3D Asset Unavailable
        </p>
        <h3 className="mt-2 font-editorial text-xl font-light text-[#3D1020]">
          Bridal avatar could not be loaded
        </h3>
        <p className="mt-2 max-w-sm text-xs font-light leading-relaxed text-[#242020]/75">
          Ensure the model is present at{" "}
          <span className="font-mono text-[#3D1020]">
            public/3d/avatar/bridal-model.glb
          </span>{" "}
          and reachable over the network.
        </p>
      </div>
    );
  }
}

export default function BridalAvatar({
  url = "/3d/avatar/bridal-model.glb",
  targetHeight = 1.65,
  rotationY = 0,
  className = "h-full w-full",
  showLoader = true,
  targetAzimuth = 0,
  targetNonce,
  autoRotate = false,
  zoomCommand = null,
  onAngleChange,
  dressHex = null,
  skinHex = null,
  onError,
  children,
}: BridalAvatarProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    // Warm the cache so the model appears on first paint.
    useGLTF.preload(url);
  }, [url]);

  return (
    <div className={`relative ${className}`}>
      {showLoader && <AvatarLoader />}

      <AvatarErrorBoundary onError={onError}>
        <Canvas
          shadows="percentage"
          dpr={isMobile ? [1, 1.35] : [1, 1.8]}
          camera={{ position: [0, 1.05, 3.6], fov: 35, near: 0.1, far: 30 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.04,
          }}
        >
          <ambientLight intensity={0.45} />
          <hemisphereLight args={["#FFF8EE", "#8A7765", 0.55]} />
          <directionalLight
            position={[2.8, 4.2, 3.2]}
            intensity={1.5}
            castShadow
            shadow-mapSize-width={isMobile ? 1024 : 2048}
            shadow-mapSize-height={isMobile ? 1024 : 2048}
            shadow-bias={-0.0002}
          />
          <directionalLight
            position={[-3.2, 2.6, 1.8]}
            intensity={0.65}
            color="#FFE7D1"
          />
          <directionalLight
            position={[0.5, 2.8, -3.5]}
            intensity={0.85}
            color="#FFF2DF"
          />

          <Suspense fallback={null}>
            <Environment resolution={256} frames={1}>
              <Lightformer
                form="rect"
                intensity={1.6}
                color="#FFF8EE"
                scale={[5, 4, 1]}
                position={[2.5, 2.4, 3]}
                target={[0, 1, 0]}
              />
              <Lightformer
                form="rect"
                intensity={0.9}
                color="#F4E2CC"
                scale={[4, 4, 1]}
                position={[-3, 1.8, 1]}
                target={[0, 1, 0]}
              />
              <Lightformer
                form="ring"
                intensity={0.8}
                color="#FFFDF8"
                scale={[3, 3, 1]}
                position={[0, 3.5, -2.5]}
                target={[0, 1, 0]}
              />
            </Environment>

            <FramedModel
              url={url}
              targetHeight={targetHeight}
              rotationY={rotationY}
              dressHex={dressHex}
              skinHex={skinHex}
            />

            {children}

            <ContactShadows
              position={[0, 0, 0]}
              opacity={0.34}
              scale={3.6}
              blur={2.4}
              far={2.2}
              color="#4A382C"
            />
          </Suspense>

          <ModelControls
            targetAzimuth={targetAzimuth}
            targetNonce={targetNonce}
            autoRotate={autoRotate}
            zoomCommand={zoomCommand}
            onAngleChange={onAngleChange}
          />
        </Canvas>
      </AvatarErrorBoundary>
    </div>
  );
}
