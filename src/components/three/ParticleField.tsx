"use client";

/* This file is an imperative Three.js animation: the frame loop mutates
   typed-array GPU buffers in place, which is the intended WebGL pattern. */

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/** Deterministic PRNG (mulberry32) — pure, stable across renders/SSR. */
function makeRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const NODE_COUNT = 92;
const BOUNDS = { x: 13, y: 7.5, z: 2.4 };
const LINK_DISTANCE = 2.7;
const CURSOR_RADIUS = 3.8; // world units within which nodes react to the cursor
const MAX_CURSOR_LINES = 20;

function buildConstellation() {
  const rand = makeRng(24601);
  const pos = new Float32Array(NODE_COUNT * 3);
  const home = new Float32Array(NODE_COUNT * 3);
  const vel = new Float32Array(NODE_COUNT * 3);
  const colors = new Float32Array(NODE_COUNT * 3);

  const blue = new THREE.Color("#60a5fa");
  const purple = new THREE.Color("#a78bfa");

  for (let i = 0; i < NODE_COUNT; i++) {
    const x = (rand() * 2 - 1) * BOUNDS.x;
    const y = (rand() * 2 - 1) * BOUNDS.y;
    const z = (rand() * 2 - 1) * BOUNDS.z;
    pos[i * 3] = home[i * 3] = x;
    pos[i * 3 + 1] = home[i * 3 + 1] = y;
    pos[i * 3 + 2] = home[i * 3 + 2] = z;

    vel[i * 3] = (rand() * 2 - 1) * 0.05;
    vel[i * 3 + 1] = (rand() * 2 - 1) * 0.05;
    vel[i * 3 + 2] = (rand() * 2 - 1) * 0.025;

    const c = blue.clone().lerp(purple, rand());
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  const edges: number[] = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    for (let j = i + 1; j < NODE_COUNT; j++) {
      const dx = pos[i * 3] - pos[j * 3];
      const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
      const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
      if (Math.hypot(dx, dy, dz) < LINK_DISTANCE) edges.push(i, j);
    }
  }

  const linePos = new Float32Array(edges.length * 3);
  return { pos, home, vel, colors, edges, linePos };
}

type ConstellationData = ReturnType<typeof buildConstellation>;

function Constellation() {
  const points = useRef<THREE.Points>(null);
  const lines = useRef<THREE.LineSegments>(null);
  const cursorLines = useRef<THREE.LineSegments>(null);
  const cursorDot = useRef<THREE.Points>(null);

  const { viewport, gl } = useThree();
  const data = useMemo<ConstellationData>(() => buildConstellation(), []);
  // Smoothed cursor (world units) + its live target in normalized coords.
  // Start off-canvas so there is no hub until the pointer actually moves.
  const cursor = useRef({ x: 999, y: 999 });
  const ndc = useRef({ x: -2, y: -2 });

  // Track the window pointer and map it onto the canvas. The canvas sits in a
  // -z-10 layer behind the content, so it never receives pointer events itself
  // — we compute the position from window coordinates against its rect.
  useEffect(() => {
    const el = gl.domElement;
    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      ndc.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ndc.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [gl]);

  const cursorLinePos = useMemo(
    () => new Float32Array(MAX_CURSOR_LINES * 2 * 3),
    []
  );
  const cursorDotPos = useMemo(() => new Float32Array(3), []);

  useFrame((_state, delta) => {
    const dt = Math.min(delta, 0.05);
    const { pos, home, vel, edges, linePos } = data;

    // Smooth the cursor toward its target world position (z = 0 plane).
    const tx = (ndc.current.x * viewport.width) / 2;
    const ty = (ndc.current.y * viewport.height) / 2;
    cursor.current.x = THREE.MathUtils.lerp(cursor.current.x, tx, 0.12);
    cursor.current.y = THREE.MathUtils.lerp(cursor.current.y, ty, 0.12);
    const ux = cursor.current.x;
    const uy = cursor.current.y;
    const r2 = CURSOR_RADIUS * CURSOR_RADIUS;

    // Update nodes: gentle drift, soft spring home, and a cursor pull.
    for (let i = 0; i < NODE_COUNT; i++) {
      const ix = i * 3;
      const iy = ix + 1;
      const iz = ix + 2;

      pos[ix] += vel[ix] * dt;
      pos[iy] += vel[iy] * dt;
      pos[iz] += vel[iz] * dt;

      // Bounce inside bounds
      if (pos[ix] > BOUNDS.x || pos[ix] < -BOUNDS.x) vel[ix] *= -1;
      if (pos[iy] > BOUNDS.y || pos[iy] < -BOUNDS.y) vel[iy] *= -1;
      if (pos[iz] > BOUNDS.z || pos[iz] < -BOUNDS.z) vel[iz] *= -1;

      // Spring back toward home so the field keeps its shape and never clumps
      pos[ix] += (home[ix] - pos[ix]) * 0.03;
      pos[iy] += (home[iy] - pos[iy]) * 0.03;

      // Gentle parting: nearby nodes ease away from the cursor, forming a
      // soft "bubble" that follows the pointer (and springs back after).
      const dx = ux - pos[ix];
      const dy = uy - pos[iy];
      const d2 = dx * dx + dy * dy;
      if (d2 < r2 && d2 > 0.0001) {
        const f = (1 - Math.sqrt(d2) / CURSOR_RADIUS) * 0.05;
        pos[ix] -= dx * f;
        pos[iy] -= dy * f;
      }
    }

    const pointsGeo = points.current?.geometry;
    if (pointsGeo) {
      (pointsGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }

    // Rebuild neighbour edges from current positions.
    for (let e = 0; e < edges.length; e += 2) {
      const a = edges[e];
      const b = edges[e + 1];
      const o = (e / 2) * 6;
      linePos[o] = pos[a * 3];
      linePos[o + 1] = pos[a * 3 + 1];
      linePos[o + 2] = pos[a * 3 + 2];
      linePos[o + 3] = pos[b * 3];
      linePos[o + 4] = pos[b * 3 + 1];
      linePos[o + 5] = pos[b * 3 + 2];
    }
    const linesGeo = lines.current?.geometry;
    if (linesGeo) {
      (linesGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }

    // Cursor links: connect the cursor to the nearest nodes within reach.
    let li = 0;
    for (let i = 0; i < NODE_COUNT && li < MAX_CURSOR_LINES; i++) {
      const nx = pos[i * 3];
      const ny = pos[i * 3 + 1];
      const nz = pos[i * 3 + 2];
      const dx = ux - nx;
      const dy = uy - ny;
      if (dx * dx + dy * dy < r2) {
        const o = li * 6;
        cursorLinePos[o] = ux;
        cursorLinePos[o + 1] = uy;
        cursorLinePos[o + 2] = 0;
        cursorLinePos[o + 3] = nx;
        cursorLinePos[o + 4] = ny;
        cursorLinePos[o + 5] = nz;
        li++;
      }
    }
    // Collapse unused segments to a degenerate point (invisible).
    for (; li < MAX_CURSOR_LINES; li++) {
      const o = li * 6;
      cursorLinePos[o] = cursorLinePos[o + 3] = ux;
      cursorLinePos[o + 1] = cursorLinePos[o + 4] = uy;
      cursorLinePos[o + 2] = cursorLinePos[o + 5] = 0;
    }
    const clGeo = cursorLines.current?.geometry;
    if (clGeo) {
      (clGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }

    // Glowing cursor node
    cursorDotPos[0] = ux;
    cursorDotPos[1] = uy;
    cursorDotPos[2] = 0;
    const cdGeo = cursorDot.current?.geometry;
    if (cdGeo) {
      (cdGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }
  });

  return (
    <>
      {/* Neighbour links */}
      <lineSegments ref={lines}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[data.linePos, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color="#3b82f6"
          transparent
          opacity={0.16}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      {/* Cursor links */}
      <lineSegments ref={cursorLines}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[cursorLinePos, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color="#8ab4ff"
          transparent
          opacity={0.5}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      {/* Nodes */}
      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[data.pos, 3]} />
          <bufferAttribute attach="attributes-color" args={[data.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.085}
          vertexColors
          transparent
          opacity={0.95}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Glowing cursor node */}
      <points ref={cursorDot}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[cursorDotPos, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.45}
          color="#dbeafe"
          transparent
          opacity={0.9}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
}

export default function ParticleField() {
  return (
    <Canvas
      camera={{ position: [0, 0, 13], fov: 55 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop="always"
    >
      <Constellation />
    </Canvas>
  );
}
