"use client";

import { useEffect, useRef } from "react";

const VERTEX_SHADER = [
  "attribute vec2 a_position;",
  "varying vec2 v_uv;",
  "void main() {",
  "  v_uv = a_position * 0.5 + 0.5;",
  "  gl_Position = vec4(a_position, 0.0, 1.0);",
  "}"
].join("\n");

const FRAGMENT_SHADER = [
  "precision highp float;",
  "varying vec2 v_uv;",
  "uniform sampler2D u_base;",
  "uniform sampler2D u_reveal;",
  "uniform float u_time;",
  "uniform float u_aspect;",
  "uniform vec3 u_stamps[24];",
  "vec2 coverUv(vec2 uv, float imageAspect, float planeAspect) {",
  "  vec2 ratio = vec2(min(planeAspect / imageAspect, 1.0), min(imageAspect / planeAspect, 1.0));",
  "  return uv * ratio + (1.0 - ratio) * 0.5;",
  "}",
  "void main() {",
  "  vec2 uv = v_uv;",
  "  float revealMask = 0.0;",
  "  float silverHighlight = 0.0;",
  "  vec2 liquidDistortion = vec2(0.0);",
  "  for (int i = 0; i < 24; i++) {",
  "    vec3 stamp = u_stamps[i];",
  "    if (stamp.z < 1.25) {",
  "      vec2 delta = (uv - stamp.xy) * vec2(u_aspect, 1.0);",
  "      float distanceToStamp = length(delta);",
  "      float age = stamp.z;",
  "      float fade = 1.0 - smoothstep(0.12, 1.25, age);",
  "      float phase = distanceToStamp * 76.0 - age * 8.5;",
  "      float ripple = sin(phase);",
  "      float radius = 0.155 + ripple * 0.006 * fade;",
  "      float brush = 1.0 - smoothstep(radius * 0.76, radius * 1.35, distanceToStamp);",
  "      revealMask = max(revealMask, brush * fade);",
  "      vec2 direction = delta / max(distanceToStamp, 0.0001);",
  "      liquidDistortion += direction * ripple * 0.0028 * fade;",
  "      float edgeDistance = abs(distanceToStamp - radius);",
  "      float silverEdge = exp(-edgeDistance * 115.0);",
  "      float silverWave = 0.55 + 0.45 * sin(phase * 0.8 + u_time * 3.5);",
  "      silverHighlight = max(silverHighlight, silverEdge * fade * silverWave);",
  "    }",
  "  }",
  "  uv += liquidDistortion;",
  "  vec2 baseUv = coverUv(uv, 1200.0 / 675.0, u_aspect);",
  "  vec2 revealUv = coverUv(uv, 1200.0 / 675.0, u_aspect);",
  "  vec3 baseColor = texture2D(u_base, clamp(baseUv, 0.001, 0.999)).rgb;",
  "  vec3 revealColor = texture2D(u_reveal, clamp(revealUv, 0.001, 0.999)).rgb;",
  "  vec3 color = mix(baseColor, revealColor, revealMask);",
  "  float movingGlint = pow(max(0.0, sin(u_time * 2.2 + v_uv.x * 7.0 + v_uv.y * 5.0)), 12.0);",
  "  float silver = clamp(silverHighlight * 0.82 + movingGlint * silverHighlight * 0.3, 0.0, 0.88);",
  "  vec3 silverColor = vec3(0.82, 0.87, 0.95);",
  "  color = mix(color, silverColor, silver * 0.72);",
  "  color += vec3(0.12, 0.15, 0.21) * silver * 0.45;",
  "  gl_FragColor = vec4(color, 1.0);",
  "}"
].join("\n");

function createShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Unable to create WebGL shader");

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader) || "Shader compilation failed";
    gl.deleteShader(shader);
    throw new Error(message);
  }

  return shader;
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new window.Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Unable to load image: " + src));
    image.src = src;
  });
}

export default function HeroLiquidReveal() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let animationFrame = 0;
    let disposed = false;
    let gl;
    let program;
    let buffer;
    let baseTexture;
    let revealTexture;
    let resizeObserver;
    let stamps = [];
    let lastPointer = null;
    const startTime = performance.now();

    const handlePointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();

      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      ) return;

      const point = {
        x: (event.clientX - rect.left) / rect.width,
        y: 1.0 - (event.clientY - rect.top) / rect.height,
        age: 0,
      };

      if (!lastPointer || Math.hypot(point.x - lastPointer.x, point.y - lastPointer.y) > 0.003) {
        stamps.push(point);
        if (stamps.length > 24) stamps.shift();
        lastPointer = point;
      }
    };

    const initialize = async () => {
      try {
        const [baseImage, revealImage] = await Promise.all([
          loadImage("/image/hero-base.webp"),
          loadImage("/image/hero-reveal.webp"),
        ]);

        if (disposed) return;

        gl = canvas.getContext("webgl", {
          alpha: false,
          antialias: true,
          powerPreference: "high-performance",
        });

        if (!gl) return;

        const vertexShader = createShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
        const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
        program = gl.createProgram();

        if (!program) throw new Error("Unable to create WebGL program");

        gl.attachShader(program, vertexShader);
        gl.attachShader(program, fragmentShader);
        gl.linkProgram(program);

        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
          throw new Error(gl.getProgramInfoLog(program) || "WebGL program link failed");
        }

        gl.useProgram(program);

        buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(
          gl.ARRAY_BUFFER,
          new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
          gl.STATIC_DRAW
        );

        const positionLocation = gl.getAttribLocation(program, "a_position");
        gl.enableVertexAttribArray(positionLocation);
        gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

        const createTexture = (image, unit, uniformName) => {
          const texture = gl.createTexture();
          if (!texture) throw new Error("Unable to create image texture");

          gl.activeTexture(gl.TEXTURE0 + unit);
          gl.bindTexture(gl.TEXTURE_2D, texture);
          gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
          gl.uniform1i(gl.getUniformLocation(program, uniformName), unit);

          return texture;
        };

        baseTexture = createTexture(baseImage, 0, "u_base");
        revealTexture = createTexture(revealImage, 1, "u_reveal");

        const timeLocation = gl.getUniformLocation(program, "u_time");
        const aspectLocation = gl.getUniformLocation(program, "u_aspect");
        const stampsLocation = gl.getUniformLocation(program, "u_stamps[0]");

        const resize = () => {
          const rect = canvas.getBoundingClientRect();
          const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.6);
          const width = Math.max(1, Math.round(rect.width * pixelRatio));
          const height = Math.max(1, Math.round(rect.height * pixelRatio));

          if (canvas.width !== width || canvas.height !== height) {
            canvas.width = width;
            canvas.height = height;
          }

          gl.viewport(0, 0, width, height);
          gl.useProgram(program);
          gl.uniform1f(aspectLocation, width / height);
        };

        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(canvas);
        resize();

        const draw = (now) => {
          if (disposed || !gl) return;

          const elapsed = (now - startTime) / 1000;
          stamps = stamps
            .map((stamp) => ({ ...stamp, age: stamp.age + 1 / 60 }))
            .filter((stamp) => stamp.age < 1.25);

          const stampData = new Float32Array(24 * 3);
          for (let i = 0; i < 24; i++) {
            const stamp = stamps[i];
            const offset = i * 3;
            stampData[offset] = stamp ? stamp.x : 0;
            stampData[offset + 1] = stamp ? stamp.y : 0;
            stampData[offset + 2] = stamp ? stamp.age : 2.0;
          }

          gl.useProgram(program);
          gl.uniform1f(timeLocation, elapsed);
          gl.uniform3fv(stampsLocation, stampData);
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

          animationFrame = window.requestAnimationFrame(draw);
        };

        window.addEventListener("pointermove", handlePointerMove, { passive: true });
        animationFrame = window.requestAnimationFrame(draw);
      } catch (error) {
        console.error("Hero liquid reveal could not be initialized:", error);
      }
    };

    initialize();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("pointermove", handlePointerMove);
      resizeObserver?.disconnect();

      if (gl) {
        if (baseTexture) gl.deleteTexture(baseTexture);
        if (revealTexture) gl.deleteTexture(revealTexture);
        if (buffer) gl.deleteBuffer(buffer);
        if (program) gl.deleteProgram(program);
      }
    };
  }, []);

  return (
    <div
      className="hero-liquid-background absolute inset-0 z-0"
      aria-hidden="true"
      style={{ backgroundImage: "url('/image/hero-base.webp')" }}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
