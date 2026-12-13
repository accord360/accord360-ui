"use client";

import { useEffect, useRef } from "react";
import { animate } from "motion";

/**
 * Each route has a faint permanent track, a stroke and a travelling glyph.
 * The SVG itself describes the completed scene, including for print and SSR.
 * Timings are seconds, measured from the start of the illustration.
 */
export function useHeroSequence() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const scene = ref.current;
    if (!scene || !window.matchMedia) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    const tracks = Array.from(scene.querySelectorAll<SVGGElement>("[data-flight]"), group => {
      const path = group.querySelector("path")!;
      const packet = group.querySelector<SVGGElement>("[data-packet]")!;
      const [start, duration] = group.dataset.flight!.split(" ").map(Number);
      const length = path.getTotalLength();
      path.style.strokeDasharray = String(length);
      return { path, packet, length, start, duration };
    });
    const beats = Array.from(scene.querySelectorAll<SVGGElement>("[data-beat]"), group => ({
      group, start: Number(group.dataset.beat),
    }));
    const clamp = (t: number) => Math.max(0, Math.min(1, t));
    function frame(time: number) {
      for (const { path, packet, length, start, duration } of tracks) {
        const t = clamp((time - start) / duration);
        const point = path.getPointAtLength(length * t);
        path.style.strokeDashoffset = String(length * (1 - t));
        packet.setAttribute("transform", `translate(${point.x} ${point.y})`);
        packet.style.opacity = String(clamp(Math.min(t, 1 - t) * 10));
      }
      for (const { group, start } of beats) {
        const t = clamp((time - start) / 0.62);
        group.style.opacity = String(0.18 + 0.82 * clamp(t * 3));
        group.setAttribute("transform", `scale(${0.72 + 0.28*t + 0.3*Math.sin(Math.PI*t)})`);
      }
    }
    frame(0);
    const sequence = animate(0, 4.6, {duration: 4.6, ease: "linear", onUpdate: frame});
    const finish = () => { sequence.stop(); frame(4.6); };
    reduce.addEventListener("change", finish);
    return () => {
      reduce.removeEventListener("change", finish);
      finish();
    };
  }, []);
  return ref;
}
