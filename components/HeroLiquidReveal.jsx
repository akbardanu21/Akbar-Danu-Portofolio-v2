"use client";

import { useEffect, useRef } from "react";

const RESOLUTION = 512;

const QUAD_VERTEX_SHADER = [
  "attribute vec2 a_position;",
  "varying vec2 v_uv;",
  "void main() {",
  "  v_uv = a_position * 0.5 + 0.5;",
  "  gl_Position = vec4(a_position, 0.0, 1.0);",
  "}"
].join("\n");

const FLUID_FRAGMENT_SHADER = [
  "precision highp float;",
  "uniform sampler2D u_prevState;",
  "uniform sampler2D u_currentState;",
  "uniform vec2 u_resolution;",
  "uniform float u_viscosity;",
  "uniform float u_decay;",
  "uniform vec2 u_mouse;",
  "uniform vec2 u_prevMouse;",
  "uniform float u_radius;",
  "uniform float u_intensity;",
  "uniform float u_mouseVelocity;",
  "varying vec2 v_uv;",
  "void main() {",
  "  vec2 texel = 1.0 / u_resolution;",
  "  float current = texture2D(u_currentState, v_uv).r - 0.5;",
  "  float previous = texture2D(u_prevState, v_uv).r - 0.5;",
  "  float left = texture2D(u_currentState, v_uv + vec2(-texel.x, 0.0)).r - 0.5;",
  "  float right = texture2D(u_currentState, v_uv + vec2(texel.x, 0.0)).r - 0.5;",
  "  float top = texture2D(u_currentState, v_uv + vec2(0.0, texel.y)).r - 0.5;",
  "  float bottom = texture2D(u_currentState, v_uv + vec2(0.0, -texel.y)).r - 0.5;",
  "  float neighbors = (left + right + top + bottom) * 0.25;",
  "  float wave = neighbors * 2.0 - previous;",
  "  wave = mix(current, wave, u_viscosity);",
  "  wave *= u_decay;",
  "  if (u_mouseVelocity > 0.0001) {",
  "    float ripple = 0.0;",
  "    for (int i = 0; i < 8; i++) {",
  "      float t = float(i) / 7.0;",
  "      vec2 trailPosition = mix(u_prevMouse, u_mouse, t);",
  "      float distanceToMouse = distance(v_uv, trailPosition);",
  "      float trailRipple = 1.0 - smoothstep(0.0, u_radius, distanceToMouse);",
  "      ripple = max(ripple, pow(trailRipple, 2.0));",
  "    }",
  "    wave += ripple * u_intensity * min(u_mouseVelocity * 10.0, 1.0);",
  "  }",
  "  float encodedWave = clamp(wave * 0.5 + 0.5, 0.0, 1.0);",
  "  gl_FragColor = vec4(encodedWave, encodedWave, encodedWave, 1.0);",
  "}"
].join("\n");

const MASK_FRAGMENT_SHADER = [
  "precision highp float;",
  "uniform sampler2D u_baseTexture;",
  "uniform sampler2D u_revealTexture;",
  "uniform sampler2D u_displacement;",
  "uniform float u_distortionStrength;",
  "uniform float u_revealSize;",
  "uniform float u_edgeSoftness;",
  "uniform float u_lightIntensity;",
  "uniform float u_specularPower;",
  "uniform vec2 u_resolution;",
  "uniform float u_baseImageAspect;",
  "uniform float u_revealImageAspect;",
  "uniform float u_planeAspect;",
  "varying vec2 v_uv;",
  "vec2 coverUv(vec2 uv, float imageAspect, float planeAspect) {",
  "  vec2 ratio = vec2(",
  "    min(planeAspect / imageAspect, 1.0),",
  "    min(imageAspect / planeAspect, 1.0)",
  "  );",
  "  return uv * ratio + (1.0 - ratio) * 0.5;",
  "}",
  "vec3 calculateNormal(vec2 uv, float strength) {",
  "  vec2 texel = 1.0 / u_resolution;",
  "  float left = texture2D(u_displacement, uv + vec2(-texel.x, 0.0)).r;",
  "  float right = texture2D(u_displacement, uv + vec2(texel.x, 0.0)).r;",
  "  float top = texture2D(u_displacement, uv + vec2(0.0, texel.y)).r;",
  "  float bottom = texture2D(u_displacement, uv + vec2(0.0, -texel.y)).r;",
  "  vec3 normal;",
  "  normal.x = (left - right) * strength;",
  "  normal.y = (bottom - top) * strength;",
  "  normal.z = 1.0;",
  "  return normalize(normal);",
  "}",
  "void main() {",
  "  float displacement = texture2D(u_displacement, v_uv).r;",
  "  vec3 normal = calculateNormal(v_uv, 50.0);",
  "  float normalDeviation = length(normal.xy);",
  "  vec2 distortion = normal.xy * u_distortionStrength;",
  "  vec2 baseUv = coverUv(v_uv + distortion, u_baseImageAspect, u_planeAspect);",
  "  vec2 revealUv = coverUv(v_uv + distortion, u_revealImageAspect, u_planeAspect);",
  "  baseUv = clamp(baseUv, 0.001, 0.999);",
  "  revealUv = clamp(revealUv, 0.001, 0.999);",
  "  vec3 baseColor = texture2D(u_baseTexture, baseUv).rgb;",
  "  vec3 revealColor = texture2D(u_revealTexture, revealUv).rgb;",
  "  float positiveDisplacement = max(0.0, (displacement - 0.5) * 2.0);",
  "  float mask = smoothstep(0.0, u_edgeSoftness, positiveDisplacement * u_revealSize);",
  "  mask = clamp(mask, 0.0, 1.0);",
  "  vec3 color = mix(baseColor, revealColor, mask);",
  "  float rippleMask = smoothstep(0.01, 0.1, normalDeviation);",
  "  vec3 lightDirection = normalize(vec3(0.5, 0.5, 1.0));",
  "  vec3 viewDirection = vec3(0.0, 0.0, 1.0);",
  "  vec3 halfDirection = normalize(lightDirection + viewDirection);",
  "  float specular = pow(max(dot(normal, halfDirection), 0.0), u_specularPower);",
  "  specular *= u_lightIntensity * rippleMask;",
  "  float fresnel = pow(1.0 - max(dot(normal, viewDirection), 0.0), 2.0);",
  "  float silverGlow = fresnel * u_lightIntensity * 0.15 * rippleMask;",
  "  color += vec3(specular + silverGlow);",
  "  gl_FragColor = vec4(color, 1.0);",
  "}"
].join("\n");

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("unable to create webgl shader");

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader) || "webgl shader compilation failed";
    gl.deleteShader(shader);
    throw new Error(message);
  }

  return shader;
}

function createProgram(gl, fragmentSource) {
  const vertexShader = compileShader(gl, gl.VERTEX_SHADER, QUAD_VERTEX_SHADER);
  const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();

  if (!program) throw new Error("unable to create webgl program");

  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const message = gl.getProgramInfoLog(program) || "webgl program link failed";
    gl.deleteProgram(program);
    throw new Error(message);
  }

  return program;
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new window.Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("unable to load hero image: " + src));
    image.src = src;
  });
}

function createTexture(gl, image) {
  const texture = gl.createTexture();
  if (!texture) throw new Error("unable to create webgl texture");

  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);

  return texture;
}

function createRenderTarget(gl, size) {
  const texture = gl.createTexture();
  const framebuffer = gl.createFramebuffer();

  if (!texture || !framebuffer) {
    throw new Error("unable to create liquid simulation render target");
  }

  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, size, size, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);

  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);

  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
    throw new Error("liquid simulation framebuffer is incomplete");
  }

  return { texture, framebuffer };
}

export default function HeroLiquidReveal() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    // Touch-first screens keep the optimized base image as a static background.
    if (window.matchMedia("(max-width: 767px), (hover: none)").matches) {
      return undefined;
    }

    let disposed = false;
    let animationFrame = 0;
    let resizeObserver;
    let gl;
    let fluidProgram;
    let maskProgram;
    let quadBuffer;
    let baseTexture;
    let revealTexture;
    let renderTargets = [];
    let currentIndex = 0;

    const mouse = { x: 0.5, y: 0.5 };
    const previousMouse = { x: 0.5, y: 0.5 };
    let mouseVelocity = 0;
    let baseAspect = 16 / 9;
    let revealAspect = 16 / 9;

    const drawQuad = (program) => {
      gl.useProgram(program);
      const position = gl.getAttribLocation(program, "a_position");
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const setTexture = (program, uniformName, texture, unit) => {
      gl.useProgram(program);
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(gl.getUniformLocation(program, uniformName), unit);
    };

    const handlePointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      ) return;

      mouse.x = (event.clientX - rect.left) / rect.width;
      mouse.y = 1.0 - (event.clientY - rect.top) / rect.height;
    };

    const initialize = async () => {
      try {
        const [baseImage, revealImage] = await Promise.all([
          loadImage("/image/hero-base.webp"),
          loadImage("/image/hero-reveal.webp"),
        ]);

        if (disposed) return;

        baseAspect = baseImage.naturalWidth / baseImage.naturalHeight;
        revealAspect = revealImage.naturalWidth / revealImage.naturalHeight;

        gl = canvas.getContext("webgl", {
          alpha: false,
          antialias: true,
          powerPreference: "high-performance",
        });

        if (!gl) return;

        fluidProgram = createProgram(gl, FLUID_FRAGMENT_SHADER);
        maskProgram = createProgram(gl, MASK_FRAGMENT_SHADER);

        quadBuffer = gl.createBuffer();
        if (!quadBuffer) throw new Error("unable to create fullscreen quad");

        gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
        gl.bufferData(
          gl.ARRAY_BUFFER,
          new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
          gl.STATIC_DRAW
        );

        baseTexture = createTexture(gl, baseImage);
        revealTexture = createTexture(gl, revealImage);
        renderTargets = [
          createRenderTarget(gl, RESOLUTION),
          createRenderTarget(gl, RESOLUTION),
          createRenderTarget(gl, RESOLUTION),
        ];

        // Reset the displacement surface to neutral grey (zero wave height).
        renderTargets.forEach((target) => {
          gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer);
          gl.viewport(0, 0, RESOLUTION, RESOLUTION);
          gl.clearColor(0.5, 0.5, 0.5, 1.0);
          gl.clear(gl.COLOR_BUFFER_BIT);
        });
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);

        setTexture(fluidProgram, "u_prevState", renderTargets[2].texture, 0);
        setTexture(fluidProgram, "u_currentState", renderTargets[0].texture, 1);
        gl.uniform2f(gl.getUniformLocation(fluidProgram, "u_resolution"), RESOLUTION, RESOLUTION);

        setTexture(maskProgram, "u_baseTexture", baseTexture, 0);
        setTexture(maskProgram, "u_revealTexture", revealTexture, 1);
        setTexture(maskProgram, "u_displacement", renderTargets[0].texture, 2);
        gl.uniform2f(gl.getUniformLocation(maskProgram, "u_resolution"), RESOLUTION, RESOLUTION);
        gl.uniform1f(gl.getUniformLocation(maskProgram, "u_distortionStrength"), 0.003);
        gl.uniform1f(gl.getUniformLocation(maskProgram, "u_revealSize"), 2.1);
        gl.uniform1f(gl.getUniformLocation(maskProgram, "u_edgeSoftness"), 0.12);
        gl.uniform1f(gl.getUniformLocation(maskProgram, "u_lightIntensity"), 0.22);
        gl.uniform1f(gl.getUniformLocation(maskProgram, "u_specularPower"), 1.4);
        gl.uniform1f(gl.getUniformLocation(maskProgram, "u_baseImageAspect"), baseAspect);
        gl.uniform1f(gl.getUniformLocation(maskProgram, "u_revealImageAspect"), revealAspect);

        const resize = () => {
          const rect = canvas.getBoundingClientRect();
          const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
          const width = Math.max(1, Math.round(rect.width * pixelRatio));
          const height = Math.max(1, Math.round(rect.height * pixelRatio));

          if (canvas.width !== width || canvas.height !== height) {
            canvas.width = width;
            canvas.height = height;
          }

          gl.viewport(0, 0, width, height);
          gl.useProgram(maskProgram);
          gl.uniform1f(gl.getUniformLocation(maskProgram, "u_planeAspect"), width / height);
        };

        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(canvas);
        resize();

        let lastTime = performance.now();

        const draw = (now) => {
          if (disposed || !gl) return;

          const delta = Math.min((now - lastTime) / 1000, 0.033);
          lastTime = now;

          const dx = mouse.x - previousMouse.x;
          const dy = mouse.y - previousMouse.y;
          mouseVelocity = Math.sqrt(dx * dx + dy * dy);

          const current = currentIndex;
          const previous = (current + 2) % 3;
          const next = (current + 1) % 3;

          // Update the fluid surface.
          gl.bindFramebuffer(gl.FRAMEBUFFER, renderTargets[next].framebuffer);
          gl.viewport(0, 0, RESOLUTION, RESOLUTION);
          setTexture(fluidProgram, "u_prevState", renderTargets[previous].texture, 0);
          setTexture(fluidProgram, "u_currentState", renderTargets[current].texture, 1);
          gl.uniform1f(gl.getUniformLocation(fluidProgram, "u_viscosity"), 0.59);
          gl.uniform1f(gl.getUniformLocation(fluidProgram, "u_decay"), Math.pow(0.96, delta * 60));
          gl.uniform2f(gl.getUniformLocation(fluidProgram, "u_mouse"), mouse.x, mouse.y);
          gl.uniform2f(gl.getUniformLocation(fluidProgram, "u_prevMouse"), previousMouse.x, previousMouse.y);
          gl.uniform1f(gl.getUniformLocation(fluidProgram, "u_radius"), 0.1);
          gl.uniform1f(gl.getUniformLocation(fluidProgram, "u_intensity"), 0.73);
          gl.uniform1f(gl.getUniformLocation(fluidProgram, "u_mouseVelocity"), mouseVelocity);
          drawQuad(fluidProgram);

          // Reveal the second photo through the liquid displacement, with silver specular lighting.
          gl.bindFramebuffer(gl.FRAMEBUFFER, null);
          gl.viewport(0, 0, canvas.width, canvas.height);

          // Restore the image textures after the fluid pass has reused texture units 0 and 1.
          // Keep the base/reveal photos bound to distinct units so they are never sampled as
          // the greyscale displacement field.
          setTexture(maskProgram, "u_baseTexture", baseTexture, 0);
          setTexture(maskProgram, "u_revealTexture", revealTexture, 1);
          setTexture(maskProgram, "u_displacement", renderTargets[next].texture, 2);
          drawQuad(maskProgram);

          currentIndex = next;
          previousMouse.x = mouse.x;
          previousMouse.y = mouse.y;

          animationFrame = window.requestAnimationFrame(draw);
        };

        gl.disable(gl.DEPTH_TEST);
        gl.disable(gl.BLEND);
        gl.clearColor(0.0, 0.0, 0.0, 1.0);

        window.addEventListener("pointermove", handlePointerMove, { passive: true });
        animationFrame = window.requestAnimationFrame(draw);
      } catch (error) {
        console.error("hero liquid reveal initialization failed:", error);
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
        renderTargets.forEach((target) => {
          gl.deleteFramebuffer(target.framebuffer);
          gl.deleteTexture(target.texture);
        });
        if (quadBuffer) gl.deleteBuffer(quadBuffer);
        if (fluidProgram) gl.deleteProgram(fluidProgram);
        if (maskProgram) gl.deleteProgram(maskProgram);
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
