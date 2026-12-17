"use client";

import React, { useEffect, useRef, useState } from "react";

export interface WebGLFlowmapBackdropProps {
  /** Active artwork URL (e.g. /assets/img/background.webp) */
  imageSrc: string;
  /** CSS object-position normalized [0..1, 0..1] to match static fallback plate */
  focalPoint?: readonly [number, number];
  /** Reference to the interactive hero section that captures pointer wakes */
  eventTargetRef: React.RefObject<HTMLElement | null>;
  /** Canvas opacity multiplier (matches plate intensity) */
  opacityClassName?: string;
}

const VERT_SRC = /* glsl */ `#version 300 es
precision highp float;
const vec2 POS[3] = vec2[3](
  vec2(-1.0, -1.0),
  vec2( 3.0, -1.0),
  vec2(-1.0,  3.0)
);
out vec2 vUv;
void main() {
  vec2 p = POS[gl_VertexID];
  vUv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`;

/**
 * MotionCraft MCP Primitive: `webgl2-pingpong-flowmap`
 * Encodes signed 2D velocity [-1, 1] into RGBA8 [0, 1] so linear filtering works
 * reliably across every WebGL 2 GPU, mobile device, and headless Chromium without
 * requiring EXT_color_buffer_float.
 */
const FLOWMAP_UPDATE_FRAG = /* glsl */ `#version 300 es
precision highp float;
uniform sampler2D uPrev;
uniform vec2 uMouse;
uniform vec2 uVel;
uniform float uAspect;
uniform float uDissipation;
uniform float uRadius;
uniform float uPulse;
in vec2 vUv;
out vec4 outColor;

void main() {
  vec4 prevSample = texture(uPrev, vUv);
  vec2 prevVel = (prevSample.xy - 0.5) * 2.0 * uDissipation;
  float prevEnergy = prevSample.z * uDissipation;

  vec2 d = vUv - uMouse;
  d.x *= uAspect;
  float distSq = dot(d, d);
  float falloff = exp(-distSq / max(uRadius * uRadius, 0.0001));

  // Optional radial shockwave burst on click/tap
  vec2 radialDir = normalize(d + vec2(0.0001));
  float ring = exp(-pow(sqrt(distSq) - 0.06, 2.0) / 0.0032) * uPulse;

  vec2 nextVel = clamp(prevVel + uVel * falloff + radialDir * ring * 0.55, -1.0, 1.0);
  float energy = clamp(max(prevEnergy, length(nextVel) + ring * 0.65), 0.0, 1.0);

  outColor = vec4(nextVel * 0.5 + 0.5, energy, 1.0);
}
`;

const DISPLAY_FRAG = /* glsl */ `#version 300 es
precision highp float;
uniform sampler2D uFlow;
uniform sampler2D uTex;
uniform vec2 uResolution;
uniform vec2 uTexSize;
uniform vec2 uFocal;
in vec2 vUv;
out vec4 outColor;

vec2 computeCoverUv(vec2 uv, vec2 viewSize, vec2 texSize, vec2 focal) {
  float viewAspect = viewSize.x / max(viewSize.y, 1.0);
  float texAspect = texSize.x / max(texSize.y, 1.0);
  vec2 scale = vec2(1.0);
  if (viewAspect > texAspect) {
    scale.y = texAspect / viewAspect;
  } else {
    scale.x = viewAspect / texAspect;
  }
  vec2 flipped = vec2(uv.x, 1.0 - uv.y);
  return (flipped - focal) * scale + focal;
}

void main() {
  vec4 flowSample = texture(uFlow, vUv);
  vec2 vel = (flowSample.xy - 0.5) * 2.0;
  float energy = flowSample.z;

  vec2 baseUv = computeCoverUv(vUv, uResolution, uTexSize, uFocal);

  // Subtle Solar-Obsidian chromatic UV refraction without shifting the static plate
  vec2 uvR = clamp(baseUv - vel * 0.022, 0.002, 0.998);
  vec2 uvG = clamp(baseUv - vel * 0.015, 0.002, 0.998);
  vec2 uvB = clamp(baseUv - vel * 0.009, 0.002, 0.998);

  float r = texture(uTex, uvR).r;
  float g = texture(uTex, uvG).g;
  float b = texture(uTex, uvB).b;
  vec3 color = vec3(r, g, b);

  // Delicate Solar Amber / Telemetry Cyan optical sheen along active liquid wakes
  vec3 wakeTint = mix(vec3(0.96, 0.65, 0.14), vec3(0.22, 0.74, 0.97), clamp(vel.x * 0.5 + 0.5, 0.0, 1.0));
  color += wakeTint * smoothstep(0.06, 0.85, energy) * 0.16;

  outColor = vec4(color, 1.0);
}
`;

function compileShader(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function linkProgram(
  gl: WebGL2RenderingContext,
  vertSrc: string,
  fragSrc: string
): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vertSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }
  const prog = gl.createProgram();
  if (!prog) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

/**
 * MotionCraft MCP `flowmap-fluid-hero` (`webgl2-pingpong-flowmap`):
 * - Zero-parallax interactive WebGL 2 Dual-FBO velocity flowmap refracting hero artwork
 *   with subtle RGB chromatic dispersion under cursor/touch wakes.
 * - Strict DPR <= 1.5 cap, IntersectionObserver + document.hidden auto-pause, idle rAF sleep,
 *   prefers-reduced-motion graceful static fallback, and full GPU disposal on unmount.
 */
export function WebGLFlowmapBackdrop({
  imageSrc,
  focalPoint = [0.5, 0.5],
  eventTargetRef,
  opacityClassName = "opacity-90",
}: WebGLFlowmapBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  const focalX = focalPoint[0];
  const focalY = focalPoint[1];

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = eventTargetRef.current;
    if (!canvas || !host) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
      premultipliedAlpha: true,
    });
    if (!gl) return;

    const updateProg = linkProgram(gl, VERT_SRC, FLOWMAP_UPDATE_FRAG);
    const displayProg = linkProgram(gl, VERT_SRC, DISPLAY_FRAG);
    if (!updateProg || !displayProg) {
      if (updateProg) gl.deleteProgram(updateProg);
      if (displayProg) gl.deleteProgram(displayProg);
      return;
    }

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    const FLOW_SIZE = 128;
    const neutralInit = new Uint8Array(FLOW_SIZE * FLOW_SIZE * 4);
    for (let i = 0; i < neutralInit.length; i += 4) {
      neutralInit[i] = 128;
      neutralInit[i + 1] = 128;
      neutralInit[i + 2] = 0;
      neutralInit[i + 3] = 255;
    }

    const createFlowTarget = () => {
      const tex = gl.createTexture();
      const fbo = gl.createFramebuffer();
      if (!tex || !fbo) return null;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        FLOW_SIZE,
        FLOW_SIZE,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        neutralInit
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      if (status !== gl.FRAMEBUFFER_COMPLETE) {
        gl.deleteFramebuffer(fbo);
        gl.deleteTexture(tex);
        return null;
      }
      return { tex, fbo };
    };

    const ping = createFlowTarget();
    const pong = createFlowTarget();
    if (!ping || !pong) {
      if (ping) {
        gl.deleteFramebuffer(ping.fbo);
        gl.deleteTexture(ping.tex);
      }
      if (pong) {
        gl.deleteFramebuffer(pong.fbo);
        gl.deleteTexture(pong.tex);
      }
      gl.deleteVertexArray(vao);
      gl.deleteProgram(updateProg);
      gl.deleteProgram(displayProg);
      return;
    }

    const artTex = gl.createTexture();
    if (!artTex) {
      gl.deleteFramebuffer(ping.fbo);
      gl.deleteTexture(ping.tex);
      gl.deleteFramebuffer(pong.fbo);
      gl.deleteTexture(pong.tex);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(updateProg);
      gl.deleteProgram(displayProg);
      return;
    }

    gl.bindTexture(gl.TEXTURE_2D, artTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const uPrev = gl.getUniformLocation(updateProg, "uPrev");
    const uMouse = gl.getUniformLocation(updateProg, "uMouse");
    const uVel = gl.getUniformLocation(updateProg, "uVel");
    const uAspect = gl.getUniformLocation(updateProg, "uAspect");
    const uDissipation = gl.getUniformLocation(updateProg, "uDissipation");
    const uRadius = gl.getUniformLocation(updateProg, "uRadius");
    const uPulse = gl.getUniformLocation(updateProg, "uPulse");

    const uFlow = gl.getUniformLocation(displayProg, "uFlow");
    const uTex = gl.getUniformLocation(displayProg, "uTex");
    const uResolution = gl.getUniformLocation(displayProg, "uResolution");
    const uTexSize = gl.getUniformLocation(displayProg, "uTexSize");
    const uFocal = gl.getUniformLocation(displayProg, "uFocal");

    let disposed = false;
    let textureLoaded = false;
    let texWidth = 1586;
    let texHeight = 992;
    let inView = true;
    let pageVisible = !document.hidden;
    let rafId = 0;
    let readTarget = ping;
    let writeTarget = pong;

    const mouse = { x: 0.5, y: 0.5, prevX: 0.5, prevY: 0.5, vx: 0, vy: 0, hasPrev: false };
    let pulseImpulse = 0;
    let activeFramesLeft = 0;

    const resize = () => {
      if (disposed) return;
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    const renderOnce = () => {
      if (disposed || !textureLoaded) return;

      const aspect = canvas.width / Math.max(canvas.height, 1);

      // Pass 1: Update offscreen 128x128 ping-pong flowmap FBO
      gl.bindFramebuffer(gl.FRAMEBUFFER, writeTarget.fbo);
      gl.viewport(0, 0, FLOW_SIZE, FLOW_SIZE);
      gl.useProgram(updateProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, readTarget.tex);
      gl.uniform1i(uPrev, 0);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform2f(uVel, mouse.vx, mouse.vy);
      gl.uniform1f(uAspect, aspect);
      gl.uniform1f(uDissipation, 0.945);
      gl.uniform1f(uRadius, 0.14);
      gl.uniform1f(uPulse, pulseImpulse);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      // Swap ping-pong buffers
      const tmp = readTarget;
      readTarget = writeTarget;
      writeTarget = tmp;

      // Decay instantaneous input velocity & shockwave
      mouse.vx *= 0.62;
      mouse.vy *= 0.62;
      pulseImpulse *= 0.72;
      if (pulseImpulse < 0.004) pulseImpulse = 0;

      // Pass 2: Chromatic UV refraction display pass
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(displayProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, readTarget.tex);
      gl.uniform1i(uFlow, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, artTex);
      gl.uniform1i(uTex, 1);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform2f(uTexSize, texWidth, texHeight);
      gl.uniform2f(uFocal, focalX, focalY);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = () => {
      rafId = 0;
      if (disposed || !inView || !pageVisible || !textureLoaded) return;
      renderOnce();
      if (activeFramesLeft > 0) {
        activeFramesLeft -= 1;
        rafId = requestAnimationFrame(tick);
      }
    };

    const wake = (frames = 120) => {
      activeFramesLeft = Math.max(activeFramesLeft, frames);
      if (!rafId && inView && pageVisible && textureLoaded && !disposed) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = 1 - (e.clientY - rect.top) / rect.height;
      if (mouse.hasPrev) {
        const dx = (nx - mouse.prevX) * 14;
        const dy = (ny - mouse.prevY) * 14;
        mouse.vx = Math.max(-1, Math.min(1, mouse.vx + dx));
        mouse.vy = Math.max(-1, Math.min(1, mouse.vy + dy));
      }
      mouse.prevX = nx;
      mouse.prevY = ny;
      mouse.x = nx;
      mouse.y = ny;
      mouse.hasPrev = true;
      wake(120);
    };

    const onPointerDown = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      mouse.x = (e.clientX - rect.left) / rect.width;
      mouse.y = 1 - (e.clientY - rect.top) / rect.height;
      mouse.prevX = mouse.x;
      mouse.prevY = mouse.y;
      mouse.hasPrev = true;
      pulseImpulse = 0.85;
      wake(140);
    };

    const onPointerLeave = () => {
      mouse.hasPrev = false;
    };

    const onVisibilityChange = () => {
      pageVisible = !document.hidden;
      if (!pageVisible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (pageVisible && activeFramesLeft > 0) {
        wake(activeFramesLeft);
      }
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      setReady(false);
    };

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";
    img.onload = () => {
      if (disposed) return;
      texWidth = img.naturalWidth || 1586;
      texHeight = img.naturalHeight || 992;
      gl.bindTexture(gl.TEXTURE_2D, artTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      textureLoaded = true;
      resize();
      renderOnce();
      setReady(true);
    };
    img.src = imageSrc;

    resize();

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
        if (!inView && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        } else if (inView && activeFramesLeft > 0) {
          wake(activeFramesLeft);
        }
      },
      { threshold: 0.02 }
    );

    const ro = new ResizeObserver(() => {
      resize();
      if (textureLoaded && !disposed) renderOnce();
    });

    io.observe(host);
    ro.observe(host);
    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerdown", onPointerDown, { passive: true });
    host.addEventListener("pointerleave", onPointerLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    canvas.addEventListener("webglcontextlost", onContextLost);

    return () => {
      disposed = true;
      setReady(false);
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerdown", onPointerDown);
      host.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      canvas.removeEventListener("webglcontextlost", onContextLost);

      gl.deleteFramebuffer(ping.fbo);
      gl.deleteTexture(ping.tex);
      gl.deleteFramebuffer(pong.fbo);
      gl.deleteTexture(pong.tex);
      gl.deleteTexture(artTex);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(updateProg);
      gl.deleteProgram(displayProg);
    };
  }, [eventTargetRef, focalX, focalY, imageSrc]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-500 ${
        ready ? opacityClassName : "opacity-0"
      }`}
    />
  );
}
