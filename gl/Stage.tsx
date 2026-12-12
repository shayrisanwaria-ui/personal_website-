"use client";
import { useEffect, useMemo, useSyncExternalStore } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { gsap } from "gsap";
import * as THREE from "three";
import { getItems, getServerItems, subscribe } from "./registry";
import { ImagePlane } from "./ImagePlane";

/**
 * The one persistent full-screen canvas. (§5)
 * - Orthographic-feeling perspective camera: 1 world unit = 1 CSS px at z = 0, so planes copy DOM rects directly.
 * - Rendering is driven from gsap.ticker *after* Lenis, so planes never lag the DOM by a frame.
 */
const CAMERA_Z = 1200;

function Rig() {
  const { camera, size } = useThree();
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    cam.fov = (2 * Math.atan(size.height / 2 / CAMERA_Z) * 180) / Math.PI;
    cam.aspect = size.width / size.height;
    cam.near = 10;
    cam.far = CAMERA_Z * 4;
    cam.position.set(size.width / 2, size.height / 2, CAMERA_Z);
    cam.lookAt(size.width / 2, size.height / 2, 0);
    cam.updateProjectionMatrix();
  }, [camera, size]);
  return null;
}

function Driver({ onReady }: { onReady: () => void }) {
  const advance = useThree((s) => s.advance);
  const gl = useThree((s) => s.gl);
  useEffect(() => {
    let first = true;
    const tick = () => {
      advance(performance.now());
      if (first) {
        first = false;
        onReady();
      }
    };
    gsap.ticker.add(tick);
    (window as unknown as { __GL__?: unknown }).__GL__ = { info: gl.info };
    return () => gsap.ticker.remove(tick);
  }, [advance, gl, onReady]);
  return null;
}

function Planes() {
  const items = useSyncExternalStore(subscribe, getItems, getServerItems);
  const geometry = useMemo(() => new THREE.PlaneGeometry(1, 1, 1, 28), []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <>
      {items.map((it) => (
        <ImagePlane key={it.uid} item={it} geometry={geometry} />
      ))}
    </>
  );
}

export default function Stage({ onFail }: { onFail: () => void }) {
  const dprCap = useMemo(() => (window.matchMedia("(pointer: coarse)").matches ? 1.5 : 2), []);
  useEffect(() => () => void document.documentElement.classList.remove("gl-on"), []);
  return (
    <div className="gl-stage" aria-hidden>
      <Canvas
        linear
        flat
        frameloop="never"
        dpr={[1, dprCap]}
        gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
        camera={{ fov: 50, position: [0, 0, CAMERA_Z] }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            onFail();
          });
        }}
      >
        <Rig />
        <Driver onReady={() => document.documentElement.classList.add("gl-on")} />
        <Planes />
      </Canvas>
    </div>
  );
}
