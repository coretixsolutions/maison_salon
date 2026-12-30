"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import type { GalleryItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import { AnimatePresence } from "motion/react";
import { CinematicGalleryViewer } from "./cinematic-gallery-viewer";

interface Exhibition3DProps {
  items: GalleryItem[];
  onOpen?: (id: string) => void;
}

interface Placement {
  x: number;
  y: number;
  w: number;
  h: number;
}

const WALL_Z = -1.35;

/** Frame sizes follow the aspect of each photograph, laid out along the back wall. */
function layoutFor(items: GalleryItem[]): Placement[] {
  const count = items.length;
  const spacing = 2.85;
  const lift = [0.1, -0.04, 0.12, 0, 0.08];
  return items.map((item, i) => {
    const dims =
      item.aspect === "landscape"
        ? { w: 2.15, h: 1.21 }
        : item.aspect === "square"
          ? { w: 1.5, h: 1.5 }
          : { w: 1.22, h: 1.61 };
    return { x: (i - (count - 1) / 2) * spacing, y: 1.62 + lift[i % lift.length], ...dims };
  });
}

/* ------------------------------------------------------------------ */
/* Architecture: espresso room, warm light, gold trim                  */
/* ------------------------------------------------------------------ */

function Room({ placements }: { placements: Placement[] }) {
  return (
    <group>
      <color attach="background" args={["#1a1411"]} />
      <fog attach="fog" args={["#1a1411", 9, 24]} />

      {/* polished stone floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 4]}>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#2a201a" roughness={0.42} metalness={0.35} />
      </mesh>
      {/* back wall */}
      <mesh position={[0, 4.2, -1.7]}>
        <planeGeometry args={[40, 9]} />
        <meshStandardMaterial color="#35281f" roughness={0.9} />
      </mesh>
      {/* darker wainscot */}
      <mesh position={[0, 1.05, -1.67]}>
        <planeGeometry args={[40, 2.1]} />
        <meshStandardMaterial color="#2b211b" roughness={0.85} />
      </mesh>
      {/* gold dado rail */}
      <mesh position={[0, 2.12, -1.64]}>
        <boxGeometry args={[40, 0.024, 0.024]} />
        <meshStandardMaterial color="#ad916b" metalness={0.9} roughness={0.32} />
      </mesh>
      {/* gold skirting */}
      <mesh position={[0, 0.05, -1.64]}>
        <boxGeometry args={[40, 0.05, 0.03]} />
        <meshStandardMaterial color="#ad916b" metalness={0.9} roughness={0.38} />
      </mesh>
      {/* slim brass pilasters between the exhibits */}
      {placements.slice(0, -1).map((p, i) => {
        const next = placements[i + 1];
        const midX = (p.x + next.x) / 2;
        return (
          <mesh key={`pilaster-${i}`} position={[midX, 3.2, -1.63]}>
            <boxGeometry args={[0.022, 6.4, 0.022]} />
            <meshStandardMaterial color="#ad916b" metalness={0.9} roughness={0.35} />
          </mesh>
        );
      })}
      {/* recessed panels behind every frame */}
      {placements.map((p, i) => (
        <mesh key={`panel-${i}`} position={[p.x, p.y, -1.6]}>
          <planeGeometry args={[p.w + 0.9, p.h + 1.0]} />
          <meshStandardMaterial color="#241b16" roughness={0.95} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* One framed photograph                                               */
/* ------------------------------------------------------------------ */

const DIM = new THREE.Color("#9d9285");
const MID = new THREE.Color("#d6ccc0");
const LIT = new THREE.Color("#ffffff");

function ExhibitFrame({
  item,
  placement,
  active,
  hovered,
  onHover,
  onSelect,
}: {
  item: GalleryItem;
  placement: Placement;
  active: boolean;
  hovered: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const photoMat = useRef<THREE.MeshBasicMaterial>(null);
  const invalidate = useThree((state) => state.invalidate);
  const texture = useLoader(THREE.TextureLoader, item.image);
  const scratch = useMemo(() => new THREE.Color(), []);

  useEffect(() => {
    // The cached loader texture is configured once for correct colour output.
    // eslint-disable-next-line react-hooks/immutability
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
  }, [texture]);

  useEffect(() => {
    invalidate();
  }, [active, hovered, invalidate]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const k = 1 - Math.exp(-delta * 7);
    const targetScale = active ? 1.045 : hovered ? 1.02 : 1;
    const nextScale = g.scale.x + (targetScale - g.scale.x) * k;
    const movingScale = Math.abs(nextScale - targetScale) > 0.0008;
    g.scale.setScalar(movingScale ? nextScale : targetScale);

    let movingColor = false;
    if (photoMat.current) {
      const target = active ? LIT : hovered ? MID : DIM;
      scratch.copy(photoMat.current.color).lerp(target, k);
      movingColor = Math.abs(scratch.r - target.r) + Math.abs(scratch.b - target.b) > 0.004;
      photoMat.current.color.copy(movingColor ? scratch : target);
    }
    if (movingScale || movingColor) state.invalidate();
  });

  const { x, y, w, h } = placement;
  return (
    <group
      ref={group}
      position={[x, y, WALL_Z]}
      onPointerOver={(event) => {
        event.stopPropagation();
        onHover(item.id);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={(event) => {
        event.stopPropagation();
        onHover(null);
        document.body.style.cursor = "";
      }}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(item.id);
      }}
    >
      {/* antique gold frame */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[w + 0.12, h + 0.12, 0.06]} />
        <meshStandardMaterial
          color="#ad916b"
          metalness={0.9}
          roughness={0.3}
          emissive="#3a2c1d"
          emissiveIntensity={active ? 0.55 : 0.3}
        />
      </mesh>
      {/* ivory matte board */}
      <mesh position={[0, 0, 0.033]}>
        <planeGeometry args={[w + 0.03, h + 0.03]} />
        <meshBasicMaterial color="#efe8dc" />
      </mesh>
      {/* photograph */}
      <mesh position={[0, 0, 0.036]}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial ref={photoMat} map={texture} toneMapped={false} color="#ffffff" />
      </mesh>
    </group>
  );
}

function Exhibits({
  items,
  placements,
  activeIndex,
  onSelect,
}: {
  items: GalleryItem[];
  placements: Placement[];
  activeIndex: number;
  onSelect: (id: string) => void;
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  return (
    <group>
      {items.map((item, i) => (
        <ExhibitFrame
          key={item.id}
          item={item}
          placement={placements[i]}
          active={i === activeIndex}
          hovered={hovered === item.id}
          onHover={setHovered}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Camera, spotlight and lights                                        */
/* ------------------------------------------------------------------ */

function SceneRig({ placements, activeIndex }: { placements: Placement[]; activeIndex: number }) {
  const camera = useThree((state) => state.camera);
  const scene = useThree((state) => state.scene);
  const invalidate = useThree((state) => state.invalidate);
  const spot = useRef<THREE.SpotLight>(null);
  const target = useMemo(() => new THREE.Vector3(0, 1.62, WALL_Z), []);
  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredLook = useMemo(() => new THREE.Vector3(), []);
  const spotTarget = useMemo(() => new THREE.Object3D(), []);
  const spotGoal = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    scene.add(spotTarget);
    return () => {
      scene.remove(spotTarget);
    };
  }, [scene, spotTarget]);

  useEffect(() => {
    invalidate();
  }, [activeIndex, invalidate]);

  useFrame((_, delta) => {
    const p = placements[activeIndex] ?? placements[0];
    if (!p) return;
    const k = 1 - Math.exp(-delta * 2.6);
    desiredPos.set(p.x * 0.64, 1.72 + (p.y - 1.62) * 0.3, 5.2 + Math.abs(p.x) * 0.2);
    desiredLook.set(p.x * 0.9, p.y - 0.02, WALL_Z);

    camera.position.lerp(desiredPos, k);
    target.lerp(desiredLook, k);
    camera.lookAt(target);
    const cameraMoving =
      Math.abs(camera.position.z - desiredPos.z) > 0.006 ||
      Math.abs(camera.position.x - desiredPos.x) > 0.006 ||
      Math.abs(target.x - desiredLook.x) > 0.006;

    let lightMoving = false;
    if (spot.current) {
      spotGoal.set(p.x, 3.7, 2.8);
      spot.current.position.lerp(spotGoal, k);
      spotTarget.position.set(p.x, p.y, WALL_Z);
      spotTarget.updateMatrixWorld();
      lightMoving = Math.abs(spot.current.position.x - p.x) > 0.012;
    }
    if (cameraMoving || lightMoving) invalidate();
  });

  return (
    <>
      <ambientLight intensity={0.52} color="#f0e2cd" />
      <directionalLight position={[3.5, 5.5, 6]} intensity={1.15} color="#ffe8c9" />
      <spotLight
        ref={spot}
        position={[0, 3.7, 2.8]}
        angle={0.58}
        penumbra={0.85}
        intensity={70}
        distance={18}
        decay={1.7}
        color="#ffe0b6"
        target={spotTarget}
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Wrapper: Canvas plus accessible HTML controls                       */
/* ------------------------------------------------------------------ */

/**
 * Spatial 3D exhibition. The camera moves through the room as the user
 * scrolls the page. Clicking the front frame opens a full-screen cinematic
 * gallery. Rendering is on demand (frameloop="demand"), so the GPU idles
 * when nothing moves.
 */
export default function Exhibition3D({ items }: Exhibition3DProps) {
  const safeItems = useMemo(() => items.slice(0, 5), [items]);
  const placements = useMemo(() => layoutFor(safeItems), [safeItems]);
  const [active, setActive] = useState(0);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const activeIndex = Math.min(active, Math.max(safeItems.length - 1, 0));
  const current = safeItems[activeIndex];

  useEffect(() => {
    return () => {
      document.body.style.cursor = "";
    };
  }, []);

  // Scroll drives the active frame while the sticky exhibition is in view.
  useEffect(() => {
    const track = trackRef.current;
    if (!track || safeItems.length < 2) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      if (viewerIndex !== null) return;
      const rect = track.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;
      const travelled = Math.min(Math.max(-rect.top, 0), scrollable);
      const progress = travelled / scrollable;
      const next = Math.min(safeItems.length - 1, Math.round(progress * (safeItems.length - 1)));
      setActive((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [safeItems.length, viewerIndex]);

  if (!current) return null;

  const step = (delta: number) => {
    setActive((value) => {
      const next = value + delta;
      return ((next % safeItems.length) + safeItems.length) % safeItems.length;
    });
  };

  const handleSelect = (id: string) => {
    const index = safeItems.findIndex((item) => item.id === id);
    if (index < 0) return;
    // Click the front frame to open the full-screen gallery. Click another frame to move to it.
    if (index === activeIndex) {
      setViewerIndex(index);
      return;
    }
    setActive(index);
  };

  const openCurrent = () => {
    setViewerIndex(activeIndex);
  };

  return (
    <div
      ref={trackRef}
      data-testid="exhibition-3d"
      data-mode="3d"
      className="relative"
      style={{ minHeight: `${Math.max(safeItems.length, 1) * 58}svh` }}
    >
      <div className="sticky top-20 overflow-hidden rounded-sm border border-ivory/10 bg-[#1a1411]">
        <div className="relative h-[62svh] min-h-[440px] max-h-[680px]">
          <div aria-hidden="true" className="absolute inset-0">
          <Canvas
            frameloop="demand"
            dpr={[1, 1.6]}
            camera={{ position: [0, 1.95, 10.8], fov: 34, near: 0.1, far: 40 }}
            gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
            onCreated={({ gl }) => {
              gl.toneMapping = THREE.ACESFilmicToneMapping;
              gl.toneMappingExposure = 1.05;
            }}
          >
            <Suspense fallback={null}>
              <Room placements={placements} />
              <SceneRig placements={placements} activeIndex={activeIndex} />
              <Exhibits items={safeItems} placements={placements} activeIndex={activeIndex} onSelect={handleSelect} />
            </Suspense>
          </Canvas>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1a1411] to-transparent" />
          <p className="eyebrow pointer-events-none absolute left-5 top-5 text-[9.5px] text-champagne/70 sm:left-7 sm:top-6">
            Spatial exhibition
          </p>
          <p className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.18em] text-champagne/55">
            Scroll to move through the room
          </p>
          </div>

          <AnimatePresence>
            {viewerIndex !== null ? (
              <CinematicGalleryViewer
                items={safeItems}
                index={viewerIndex}
                onClose={() => setViewerIndex(null)}
                onIndexChange={(next) => {
                  setViewerIndex(next);
                  setActive(next);
                }}
              />
            ) : null}
          </AnimatePresence>
        </div>

        <div className="border-t border-gold/20 px-5 py-5 sm:px-7 sm:py-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div aria-live="polite" aria-atomic="true">
              <p className="eyebrow text-[9.5px] text-gold">
                Now viewing {String(activeIndex + 1).padStart(2, "0")} / {String(safeItems.length).padStart(2, "0")} —{" "}
                {current.category}
              </p>
              <h3
                data-testid="exhibit-title"
                className="mt-2 font-display text-[clamp(1.7rem,2.6vw,2.2rem)] leading-tight text-ivory"
              >
                {current.title}
              </h3>
              <p className="mt-1.5 max-w-md text-sm leading-relaxed text-champagne/70">{current.caption}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => { step(-1); }}
                aria-label="Previous exhibit"
                className="inline-flex size-11 items-center justify-center rounded-pill border border-ivory/25 text-ivory transition-colors hover:bg-ivory/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <ArrowLeft aria-hidden="true" className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => { step(1); }}
                aria-label="Next exhibit"
                className="inline-flex size-11 items-center justify-center rounded-pill border border-ivory/25 text-ivory transition-colors hover:bg-ivory/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <ArrowRight aria-hidden="true" className="size-4" />
              </button>
              <button
                type="button"
                onClick={openCurrent}
                className="inline-flex h-11 items-center gap-2 rounded-pill bg-ivory px-5 text-[11px] font-semibold uppercase tracking-[0.08em] text-obsidian transition-colors hover:bg-champagne focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-gold"
              >
                <Maximize2 aria-hidden="true" className="size-3.5" />
                Open details
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Exhibits">
            {safeItems.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => { setActive(i); }}
                aria-pressed={i === activeIndex}
                className={cn(
                  "rounded-pill border px-3.5 py-2 text-[11px] tracking-[0.02em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                  i === activeIndex
                    ? "border-gold bg-gold/15 text-ivory"
                    : "border-ivory/15 text-champagne/75 hover:border-gold/50 hover:text-ivory",
                )}
              >
                <span aria-hidden="true" className="mr-1.5 text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item.title}
              </button>
            ))}
          </div>
          <p className="mt-4 text-xs text-champagne/75">
            Scroll to move through the room. Click the front frame, or use Open details, to open a full-screen gallery.
          </p>
        </div>
      </div>
    </div>
  );
}
