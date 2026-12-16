"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import type { CoursePicture } from "@/models/course.model";
import type { Topic } from "@/models/topic.model";
import { thickness } from "@/views/components/coverArt";
import { createCoverTexture } from "./coverTexture";
import { createBookGeometry, easeOut } from "./geometry";
import { useReducedMotion } from "@/views/components/useReducedMotion";
import { Stage } from "./Stage";

type CourseBookProps = {
  title: string;
  lessons: number;
  look: Pick<Topic, "id" | "cover" | "onCover" | "accents">;
  picture: CoursePicture | null;
  fallback: ReactNode;
};

const WIDTH = 2.05;
const HEIGHT = 2.87;

function StandingBook({ title, lessons, look, picture, still }: Omit<CourseBookProps, "fallback"> & { still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const motion = useRef({ time: 0, turn: 0, push: 0, dragging: false, lastX: 0 });
  const canvas = useThree((state) => state.gl.domElement);
  const depth = 0.16 + thickness(lessons) * 0.85;

  const book = useMemo(() => createBookGeometry(), []);
  const cover = useMemo(() => createCoverTexture(title, look, picture), [title, look, picture]);
  useEffect(
    () => () => {
      book.cover.dispose();
      book.pages.dispose();
    },
    [book],
  );
  useEffect(() => () => cover.dispose(), [cover]);

  useEffect(() => {
    const state = motion.current;
    const down = (event: PointerEvent) => {
      state.dragging = true;
      state.lastX = event.clientX;
    };
    const move = (event: PointerEvent) => {
      if (!state.dragging) return;
      state.push = (event.clientX - state.lastX) * 0.009;
      state.turn += state.push;
      state.lastX = event.clientX;
    };
    const up = () => {
      state.dragging = false;
    };
    canvas.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      canvas.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [canvas]);

  useFrame(({ pointer, size }, delta) => {
    if (!group.current) return;
    const state = motion.current;
    const elapsed = Math.min(delta, 0.05);
    state.time = still ? 10 : state.time + elapsed;
    if (!state.dragging) {
      state.push *= 0.93;
      state.turn += state.push;
      // Settle back to the front cover, by the shorter way round.
      const front = Math.round(state.turn / (Math.PI * 2)) * Math.PI * 2;
      state.turn = THREE.MathUtils.damp(state.turn, front, 0.9, elapsed);
    }
    const opening = easeOut(state.time / 1.3);
    group.current.rotation.set(
      0.1 - (still ? 0 : pointer.y * 0.08),
      -0.5 + state.turn + (1 - opening) * 2.6 + (still ? 0 : Math.sin(state.time * 0.7) * 0.1 + pointer.x * 0.2),
      -0.05,
    );
    group.current.position.y = 0.12 + (still ? 0 : Math.sin(state.time * 1.1) * 0.05);
    group.current.scale.setScalar(Math.min(1.1, 1.2 * (size.width / size.height)));
  });

  return (
    <group ref={group}>
      <group rotation={[Math.PI / 2, 0, 0]}>
        <group position={[0, -depth / 2, 0]} scale={[WIDTH, depth, HEIGHT]}>
          <mesh geometry={book.cover} castShadow receiveShadow>
            <meshStandardMaterial color={look.cover} roughness={0.6} />
          </mesh>
          <mesh geometry={book.pages} receiveShadow>
            <meshStandardMaterial color="#FFFDF6" roughness={0.95} />
          </mesh>
        </group>
      </group>
      <mesh position={[0.03 * WIDTH, 0, depth / 2 + 0.004]}>
        <planeGeometry args={[WIDTH * 0.94, HEIGHT]} />
        <meshStandardMaterial map={cover} roughness={0.6} />
      </mesh>
    </group>
  );
}

/** The course as a 3D hardback. Drag to turn it. */
export function CourseBook({ fallback, ...book }: CourseBookProps) {
  const still = useReducedMotion();
  return (
    <Stage fallback={fallback}>
      <StandingBook {...book} still={still} />
    </Stage>
  );
}
