"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type * as ThreeNS from "three";

const MODEL_URL = "/assets/models/hero-monolith.glb";
const FALLBACK_URL = "/assets/hero-monolith-fallback.webp";

interface Hero3DStageProps {
  /** When true the camera dive has started: the monolith freezes. */
  paused?: boolean;
}

/**
 * Live 3D centerpiece for Act 01 (desktop, fine pointer, motion-safe only):
 * a Bob-modeled emerald-glass laptop monolith with an orbiting lens-iris ring,
 * exported as an optimized Meshopt GLB and rendered with Three.js.
 * Everything three.js-related is dynamically imported inside the effect so the
 * library never ships to mobile / reduced-motion visitors, who get the static
 * Bob render (hero-monolith-fallback.webp) instead.
 */
export function Hero3DStage({ paused = false }: Hero3DStageProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(paused);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const gate = window.matchMedia(
      "(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (pointer: fine)"
    );
    if (!gate.matches) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;

    const boot = async () => {
      try {
        const THREE = await import("three");
        const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
        const { MeshoptDecoder } = await import(
          "three/examples/jsm/libs/meshopt_decoder.module.js"
        );
        const { RoomEnvironment } = await import(
          "three/examples/jsm/environments/RoomEnvironment.js"
        );
        if (disposed) return;

        const renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        });
        renderer.setClearColor(0x000000, 0);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.domElement.setAttribute("aria-hidden", "true");
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        host.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const pmrem = new THREE.PMREMGenerator(renderer);
        const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
        scene.environment = envTexture;

        const camera = new THREE.PerspectiveCamera(32, 1, 0.05, 20);
        camera.position.set(0.58, 0.44, 1.02);
        camera.lookAt(0, 0.16, 0);

        const key = new THREE.DirectionalLight(0xc8f169, 2.1);
        key.position.set(-1.2, 1.4, 0.9);
        scene.add(key);

        const rim = new THREE.DirectionalLight(0x7dd3fc, 1.4);
        rim.position.set(1.3, 0.7, -0.6);
        scene.add(rim);

        const loader = new GLTFLoader();
        loader.setMeshoptDecoder(MeshoptDecoder);

        const gltf = await loader.loadAsync(MODEL_URL);
        if (disposed) {
          renderer.dispose();
          return;
        }

        const root = new THREE.Group();
        root.add(gltf.scene);
        scene.add(root);

        // Bob collapses its palette into two shared materials (glass with
        // KHR_materials_transmission, and an opaque one), so transmission glass
        // renders near-white in Three.js without a transmission pass. Re-tune
        // per mesh node back into the emerald/lime/steel palette of the plate.
        const glassShell = new THREE.MeshPhysicalMaterial({
          color: 0x14684c,
          metalness: 0.0,
          roughness: 0.1,
          transparent: true,
          opacity: 0.3,
          clearcoat: 1,
          clearcoatRoughness: 0.06,
          envMapIntensity: 0.35,
        });
        const darkDeck = new THREE.MeshStandardMaterial({
          color: 0x07110f,
          metalness: 0.1,
          roughness: 0.55,
          envMapIntensity: 0.25,
        });
        const steel = new THREE.MeshStandardMaterial({
          color: 0xcbd6d1,
          metalness: 0.94,
          roughness: 0.24,
          envMapIntensity: 1.0,
        });
        const limeGlow = new THREE.MeshStandardMaterial({
          color: 0xc8f169,
          emissive: 0xc8f169,
          emissiveIntensity: 1.1,
          metalness: 0.2,
          roughness: 0.3,
        });
        const limeGlass = new THREE.MeshPhysicalMaterial({
          color: 0xc8f169,
          emissive: 0x9fc93a,
          emissiveIntensity: 0.35,
          transparent: true,
          opacity: 0.72,
          roughness: 0.12,
          clearcoat: 1,
        });
        const skyGlass = new THREE.MeshPhysicalMaterial({
          color: 0x7dd3fc,
          transparent: true,
          opacity: 0.7,
          roughness: 0.12,
          clearcoat: 1,
        });
        const coralGlass = new THREE.MeshPhysicalMaterial({
          color: 0xff8a72,
          transparent: true,
          opacity: 0.7,
          roughness: 0.12,
          clearcoat: 1,
        });

        const MATERIAL_BY_NODE: Record<string, ThreeNS.Material> = {
          base: glassShell,
          base_deck: darkDeck,
          keys: darkDeck,
          lid: glassShell,
          screen: darkDeck,
          hinge: steel,
          ring: steel,
          ring_inner: limeGlow,
          tile_a: limeGlass,
          tile_b: skyGlass,
          tile_c: coralGlass,
          core: limeGlow,
        };

        gltf.scene.traverse((obj) => {
          const mesh = obj as { isMesh?: boolean; name?: string; material?: unknown };
          if (!mesh.isMesh) return;
          const candidates = [mesh.name, (mesh as { parent?: { name?: string } }).parent?.name];
          const key = candidates
            .map((name) => Object.keys(MATERIAL_BY_NODE).find((node) => name === node))
            .find(Boolean);
          if (key) mesh.material = MATERIAL_BY_NODE[key];
        });

        const box = new THREE.Box3().setFromObject(gltf.scene);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        gltf.scene.position.sub(center);

        const radius = Math.max(size.x, size.y, size.z) * 0.5;
        const fit = radius / Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
        camera.position.setLength(fit * 4.05);
        camera.lookAt(0, 0, 0);

        // Nudge the sculpture to the right of the frame so the editorial
        // headline keeps the left column clear (matches the old film framing).
        root.position.x = radius * 0.62;
        const baseY = -radius * 0.14;
        root.position.y = baseY;

        const resize = () => {
          const w = host.clientWidth || 1;
          const h = host.clientHeight || 1;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        };
        resize();
        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(host);

        const pointer = { x: 0, y: 0 };
        const onPointerMove = (event: PointerEvent) => {
          const rect = host.getBoundingClientRect();
          pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
          pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        };
        window.addEventListener("pointermove", onPointerMove, { passive: true });

        let visible = true;
        const io = new IntersectionObserver(
          (entries) => {
            visible = entries.some((entry) => entry.isIntersecting);
          },
          { threshold: 0.01 }
        );
        io.observe(host);

        const clock = new THREE.Clock();
        let raf = 0;
        let swayX = 0;
        let swayY = 0;

        const renderFrame = () => {
          renderer.render(scene, camera);
        };

        const tick = () => {
          raf = requestAnimationFrame(tick);
          if (!visible) return;

          const t = clock.getElapsedTime();
          if (!pausedRef.current) {
            swayX += (pointer.x * 0.22 - swayX) * 0.06;
            swayY += (pointer.y * 0.12 - swayY) * 0.06;
            root.rotation.y = Math.sin(t * 0.28) * 0.34 + swayX;
            root.rotation.x = Math.sin(t * 0.2 + 1.1) * 0.04 + swayY;
            root.position.y = baseY + Math.sin(t * 0.7) * 0.012;
          }
          renderFrame();
        };

        renderFrame();
        setReady(true);
        tick();

        cleanup = () => {
          cancelAnimationFrame(raf);
          resizeObserver.disconnect();
          io.disconnect();
          window.removeEventListener("pointermove", onPointerMove);
          scene.traverse((obj) => {
            const mesh = obj as { geometry?: { dispose: () => void }; material?: unknown };
            mesh.geometry?.dispose();
            const material = mesh.material as
              | { dispose: () => void }
              | Array<{ dispose: () => void }>
              | undefined;
            if (Array.isArray(material)) material.forEach((m) => m.dispose());
            else material?.dispose();
          });
          envTexture.dispose();
          pmrem.dispose();
          renderer.dispose();
          renderer.domElement.remove();
        };
      } catch {
        if (!disposed) setFailed(true);
      }
    };

    boot();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return (
    <div className="hero-3d-stage" aria-hidden="true">
      {!failed && (
        <div
          ref={hostRef}
          className={`hero-3d-canvas${ready ? " is-ready" : ""}`}
        />
      )}
      <Image
        src={FALLBACK_URL}
        alt=""
        aria-hidden="true"
        width={900}
        height={756}
        priority
        unoptimized
        sizes="(min-width: 1024px) 46vw, 100vw"
        className={`hero-3d-fallback${ready && !failed ? " is-hidden" : ""}`}
      />
    </div>
  );
}
