"use client";

import { useEffect, useRef } from "react";

// A soft band of sunlight travels across the skyline, following the pointer.
// The photograph and all controls render independently of WebGL.
export function SkyLight({ scene }: { scene: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    const hero = element?.parentElement;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (!element || !hero || motion.matches) return;
    const gl = element.getContext("webgl2", { antialias: false, depth: false });
    if (!gl) return;

    const program = gl.createProgram();
    if (!program) return;
    const attach = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    attach(gl.VERTEX_SHADER, `#version 300 es
      out vec2 uv;
      void main() {
        uv = vec2(gl_VertexID == 1 ? 2. : 0., gl_VertexID == 2 ? 2. : 0.);
        gl_Position = vec4(uv * 2. - 1., 0., 1.);
      }`);
    attach(gl.FRAGMENT_SHADER, `#version 300 es
      precision mediump float;
      in vec2 uv;
      uniform float center;
      out vec4 color;
      void main() {
        float d = uv.x + (1. - uv.y) * .27 - center;
        float glow = exp(-28. * d * d) + .25 * exp(-400. * (d-.23) * (d-.23));
        float alpha = glow * .19 * smoothstep(.25, .8, uv.x) * uv.y;
        color = vec4(vec3(1., .87, .52) * alpha, alpha);
      }`);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);
    const center = gl.getUniformLocation(program, "center");
    let frame = 0;
    let position = .12;
    let target = 1.12;
    const paint = () => {
      frame = 0;
      if (motion.matches) {
        gl.clear(gl.COLOR_BUFFER_BIT);
        return;
      }
      position += (target - position) * .035;
      gl.uniform1f(center, position);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (Math.abs(target - position) > .002) frame = requestAnimationFrame(paint);
    }
    function move(event: PointerEvent) {
      target = .42 + .85 * event.clientX / window.innerWidth;
      if (!frame) paint();
    }
    paint();
    function changeMotion() {
      cancelAnimationFrame(frame);
      paint();
    }
    motion.addEventListener("change", changeMotion);
    hero.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", changeMotion);
      hero.removeEventListener("pointermove", move);
      gl.deleteProgram(program);
    };
  }, [scene]);

  return <canvas ref={canvas} aria-hidden="true" width={640} height={320} className="pointer-events-none absolute inset-0 size-full" />;
}
