"use client";

import { useEffect, useRef } from "react";

// Ported from cortiz2894/mouse-effects/src/components/mask-cursor/index.tsx.
// The fluid and mask GLSL below retain the reference implementation's
// wave equation, displacement-based reveal, specular reflection and Fresnel glow.

const RESOLUTION = 512;

const SETTINGS = {
  intensity: 0.73,
  scale: 0.1,
  viscosity: 0.59,
  decay: 0.96,
  distortionStrength: 0.002,
  revealSize: 1.9,
  edgeSoftness: 0.1,
  lightIntensity: 0.24,
  specularPower: 1.0,
};

const QUAD_VERTEX_SHADER = `
  attribute vec2 position;
  varying vec2 vUv;

  void main() {
    vUv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FLUID_UPDATE_SHADER = `
  uniform sampler2D uPrevState;
  uniform sampler2D uCurrentState;
  uniform vec2 uResolution;
  uniform float uViscosity;
  uniform float uDecay;

  uniform vec2 uMouse;
  uniform vec2 uPrevMouse;
  uniform float uRadius;
  uniform float uIntensity;
  uniform float uMouseVelocity;

  varying vec2 vUv;

  void main() {
    vec2 texel = 1.0 / uResolution;

    float current = texture2D(uCurrentState, vUv).r;
    float prev = texture2D(uPrevState, vUv).r;

    float left = texture2D(uCurrentState, vUv + vec2(-texel.x, 0.0)).r;
    float right = texture2D(uCurrentState, vUv + vec2(texel.x, 0.0)).r;
    float top = texture2D(uCurrentState, vUv + vec2(0.0, texel.y)).r;
    float bottom = texture2D(uCurrentState, vUv + vec2(0.0, -texel.y)).r;

    float neighbors = (left + right + top + bottom) * 0.25;
    float wave = neighbors * 2.0 - prev;
    wave = mix(current, wave, uViscosity);
    wave *= uDecay;

    if (uMouseVelocity > 0.0001) {
      float dist = distance(vUv, uMouse);

      // Equivalent to the reference's reversed smoothstep, written with
      // ascending edges for consistent GLSL behavior across browsers.
      float ripple = 1.0 - smoothstep(0.0, uRadius, dist);
      ripple = pow(ripple, 2.0);

      for (int i = 0; i < 8; i++) {
        float t = float(i) / 8.0;
        vec2 trailPos = mix(uPrevMouse, uMouse, t);
        float trailDistance = distance(vUv, trailPos);
        float trailRipple = 1.0 - smoothstep(0.0, uRadius * 0.7, trailDistance);
        ripple = max(ripple, pow(trailRipple, 2.0));
      }

      float finalRipple = ripple * uIntensity * min(uMouseVelocity * 10.0, 1.0);
      wave += finalRipple;
    }

    gl_FragColor = vec4(wave, wave, wave, 1.0);
  }
`;

const MASK_VERTEX_SHADER = `
  attribute vec2 position;
  varying vec2 vUv;

  void main() {
    vUv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const MASK_FRAGMENT_SHADER = `
  uniform sampler2D uBaseTexture;
  uniform sampler2D uRevealTexture;
  uniform sampler2D uDisplacement;
  uniform float uDistortionStrength;
  uniform float uRevealSize;
  uniform float uEdgeSoftness;
  uniform float uLightIntensity;
  uniform float uSpecularPower;
  uniform vec2 uResolution;
  uniform float uBaseImageAspect;
  uniform float uRevealImageAspect;
  uniform float uPlaneAspect;

  varying vec2 vUv;

  vec2 coverUv(vec2 uv, float imageAspect, float planeAspect) {
    vec2 ratio = vec2(
      min(planeAspect / imageAspect, 1.0),
      min(imageAspect / planeAspect, 1.0)
    );

    return vec2(
      uv.x * ratio.x + (1.0 - ratio.x) * 0.5,
      uv.y * ratio.y + (1.0 - ratio.y) * 0.5
    );
  }

  vec3 calculateNormal(vec2 uv, float strength) {
    vec2 texel = 1.0 / uResolution;

    float left = texture2D(uDisplacement, uv + vec2(-texel.x, 0.0)).r;
    float right = texture2D(uDisplacement, uv + vec2(texel.x, 0.0)).r;
    float top = texture2D(uDisplacement, uv + vec2(0.0, texel.y)).r;
    float bottom = texture2D(uDisplacement, uv + vec2(0.0, -texel.y)).r;

    vec3 normal;
    normal.x = (left - right) * strength;
    normal.y = (bottom - top) * strength;
    normal.z = 1.0;

    return normalize(normal);
  }

  void main() {
    float displacement = texture2D(uDisplacement, vUv).r;

    vec3 normal = calculateNormal(vUv, 50.0);
    float normalDeviation = length(normal.xy);

    vec2 distortion = normal.xy * uDistortionStrength;

    vec2 baseUv = coverUv(vUv + distortion, uBaseImageAspect, uPlaneAspect);
    vec2 revealUv = coverUv(vUv + distortion, uRevealImageAspect, uPlaneAspect);

    baseUv = clamp(baseUv, 0.001, 0.999);
    revealUv = clamp(revealUv, 0.001, 0.999);

    vec4 baseColor = texture2D(uBaseTexture, baseUv);
    vec4 revealColor = texture2D(uRevealTexture, revealUv);

    float mask = displacement * uRevealSize;
    mask = smoothstep(0.0, uEdgeSoftness, mask);
    mask = clamp(mask, 0.0, 1.0);

    vec3 color = mix(baseColor.rgb, revealColor.rgb, mask);

    float rippleMask = smoothstep(0.01, 0.1, normalDeviation);

    vec3 lightDir = normalize(vec3(0.5, 0.5, 1.0));
    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    vec3 halfDir = normalize(lightDir + viewDir);

    float specular = pow(max(dot(normal, halfDir), 0.0), uSpecularPower);
    specular *= uLightIntensity * rippleMask;

    color += vec3(specular);

    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.0);
    color += vec3(fresnel * uLightIntensity * 0.15 * rippleMask);

    gl_FragColor = vec4(color, 1.0);
  }
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("could not create shader");

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader) || "shader compilation failed";
    gl.deleteShader(shader);
    throw new Error(message);
  }

  return shader;
}

function createProgram(gl, fragmentSource) {
  const vertexShader = compileShader(gl, gl.VERTEX_SHADER, QUAD_VERTEX_SHADER);
  const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();

  if (!program) throw new Error("could not create WebGL program");

  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const message = gl.getProgramInfoLog(program) || "WebGL program link failed";
    gl.deleteProgram(program);
    throw new Error(message);
  }

  return program;
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new window.Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("could not load hero image: " + src));
    image.src = src;
  });
}

function createImageTexture(gl, image) {
  const texture = gl.createTexture();
  if (!texture) throw new Error("could not create image texture");

  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);

  return texture;
}

function createFluidTarget(gl, linearFloat) {
  const texture = gl.createTexture();
  const framebuffer = gl.createFramebuffer();

  if (!texture || !framebuffer) {
    throw new Error("could not create fluid render target");
  }

  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, linearFloat ? gl.LINEAR : gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, linearFloat ? gl.LINEAR : gl.NEAREST);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, RESOLUTION, RESOLUTION, 0, gl.RGBA, gl.FLOAT, null);

  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);

  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
    gl.deleteFramebuffer(framebuffer);
    gl.deleteTexture(texture);
    throw new Error("floating-point fluid framebuffer is not supported by this browser");
  }

  return { texture, framebuffer };
}

export default function HeroLiquidReveal() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    // Keep the first photo static on touch-first screens.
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

    const handlePointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();

      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      ) {
        return;
      }

      mouse.x = (event.clientX - rect.left) / rect.width;
      mouse.y = 1.0 - (event.clientY - rect.top) / rect.height;
    };

    const getUniforms = (program, names) => {
      const uniforms = {};
      names.forEach((name) => {
        uniforms[name] = gl.getUniformLocation(program, name);
      });
      return uniforms;
    };

    const bindTexture = (unit, texture) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, texture);
    };

    const drawQuad = (program) => {
      gl.useProgram(program);
      const position = gl.getAttribLocation(program, "position");
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const initialize = async () => {
      try {
        const [baseImage, revealImage] = await Promise.all([
          loadImage("/image/Untitled%20Design.png"),
          loadImage("/image/Bertato%20Leher.png"),
        ]);

        if (disposed) return;

        baseAspect = baseImage.naturalWidth / baseImage.naturalHeight;
        revealAspect = revealImage.naturalWidth / revealImage.naturalHeight;

        gl = canvas.getContext("webgl", {
          alpha: false,
          antialias: true,
          powerPreference: "high-performance",
          premultipliedAlpha: false,
        });

        if (!gl) throw new Error("WebGL is not available");

        const floatTextureExtension = gl.getExtension("OES_texture_float");
        const floatColorExtension = gl.getExtension("WEBGL_color_buffer_float");
        const floatLinearExtension = gl.getExtension("OES_texture_float_linear");

        if (!floatTextureExtension || !floatColorExtension) {
          throw new Error("floating-point WebGL render targets are not supported");
        }

        fluidProgram = createProgram(gl, FLUID_UPDATE_SHADER);
        maskProgram = createProgram(gl, MASK_FRAGMENT_SHADER);

        quadBuffer = gl.createBuffer();
        if (!quadBuffer) throw new Error("could not create fullscreen quad");

        gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
        gl.bufferData(
          gl.ARRAY_BUFFER,
          new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
          gl.STATIC_DRAW
        );

        baseTexture = createImageTexture(gl, baseImage);
        revealTexture = createImageTexture(gl, revealImage);

        renderTargets = [
          createFluidTarget(gl, Boolean(floatLinearExtension)),
          createFluidTarget(gl, Boolean(floatLinearExtension)),
          createFluidTarget(gl, Boolean(floatLinearExtension)),
        ];

        renderTargets.forEach((target) => {
          gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer);
          gl.viewport(0, 0, RESOLUTION, RESOLUTION);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
        });

        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.disable(gl.DEPTH_TEST);
        gl.disable(gl.BLEND);

        const fluidUniforms = getUniforms(fluidProgram, [
          "uPrevState",
          "uCurrentState",
          "uResolution",
          "uViscosity",
          "uDecay",
          "uMouse",
          "uPrevMouse",
          "uRadius",
          "uIntensity",
          "uMouseVelocity",
        ]);

        const maskUniforms = getUniforms(maskProgram, [
          "uBaseTexture",
          "uRevealTexture",
          "uDisplacement",
          "uDistortionStrength",
          "uRevealSize",
          "uEdgeSoftness",
          "uLightIntensity",
          "uSpecularPower",
          "uResolution",
          "uBaseImageAspect",
          "uRevealImageAspect",
          "uPlaneAspect",
        ]);

        gl.useProgram(fluidProgram);
        gl.uniform2f(fluidUniforms.uResolution, RESOLUTION, RESOLUTION);
        gl.uniform1f(fluidUniforms.uViscosity, SETTINGS.viscosity);
        gl.uniform1f(fluidUniforms.uDecay, SETTINGS.decay);
        gl.uniform1f(fluidUniforms.uRadius, SETTINGS.scale);
        gl.uniform1f(fluidUniforms.uIntensity, SETTINGS.intensity);

        gl.useProgram(maskProgram);
        gl.uniform1i(maskUniforms.uBaseTexture, 0);
        gl.uniform1i(maskUniforms.uRevealTexture, 1);
        gl.uniform1i(maskUniforms.uDisplacement, 2);
        gl.uniform1f(maskUniforms.uDistortionStrength, SETTINGS.distortionStrength);
        gl.uniform1f(maskUniforms.uRevealSize, SETTINGS.revealSize);
        gl.uniform1f(maskUniforms.uEdgeSoftness, SETTINGS.edgeSoftness);
        gl.uniform1f(maskUniforms.uLightIntensity, SETTINGS.lightIntensity);
        gl.uniform1f(maskUniforms.uSpecularPower, SETTINGS.specularPower);
        gl.uniform2f(maskUniforms.uResolution, RESOLUTION, RESOLUTION);
        gl.uniform1f(maskUniforms.uBaseImageAspect, baseAspect);
        gl.uniform1f(maskUniforms.uRevealImageAspect, revealAspect);

        const resize = () => {
          const rect = canvas.getBoundingClientRect();
          const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
          const width = Math.max(1, Math.round(rect.width * pixelRatio));
          const height = Math.max(1, Math.round(rect.height * pixelRatio));

          if (canvas.width !== width || canvas.height !== height) {
            canvas.width = width;
            canvas.height = height;
          }

          gl.bindFramebuffer(gl.FRAMEBUFFER, null);
          gl.viewport(0, 0, width, height);
          gl.useProgram(maskProgram);
          gl.uniform1f(maskUniforms.uPlaneAspect, width / height);
        };

        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(canvas);
        resize();

        const renderFrame = () => {
          if (disposed || !gl) return;

          // Match the reference implementation: measure cursor velocity
          // before injecting the ripple into this frame's fluid simulation.
          const dx = mouse.x - previousMouse.x;
          const dy = mouse.y - previousMouse.y;
          mouseVelocity = Math.sqrt(dx * dx + dy * dy);

          const current = currentIndex;
          const previous = (current + 2) % 3;
          const next = (current + 1) % 3;

          // 1. Run the source project's ping-pong fluid wave simulation.
          gl.bindFramebuffer(gl.FRAMEBUFFER, renderTargets[next].framebuffer);
          gl.viewport(0, 0, RESOLUTION, RESOLUTION);
          gl.useProgram(fluidProgram);

          bindTexture(0, renderTargets[previous].texture);
          bindTexture(1, renderTargets[current].texture);
          gl.uniform1i(fluidUniforms.uPrevState, 0);
          gl.uniform1i(fluidUniforms.uCurrentState, 1);
          gl.uniform2f(fluidUniforms.uMouse, mouse.x, mouse.y);
          gl.uniform2f(fluidUniforms.uPrevMouse, previousMouse.x, previousMouse.y);
          gl.uniform1f(fluidUniforms.uMouseVelocity, mouseVelocity);
          drawQuad(fluidProgram);

          // 2. Reveal image two through the simulated displacement and apply
          //    the original specular + Fresnel silver lighting.
          gl.bindFramebuffer(gl.FRAMEBUFFER, null);
          gl.viewport(0, 0, canvas.width, canvas.height);
          gl.useProgram(maskProgram);

          bindTexture(0, baseTexture);
          bindTexture(1, revealTexture);
          bindTexture(2, renderTargets[next].texture);
          gl.uniform1i(maskUniforms.uBaseTexture, 0);
          gl.uniform1i(maskUniforms.uRevealTexture, 1);
          gl.uniform1i(maskUniforms.uDisplacement, 2);
          drawQuad(maskProgram);

          currentIndex = next;
          previousMouse.x = mouse.x;
          previousMouse.y = mouse.y;

          animationFrame = window.requestAnimationFrame(renderFrame);
        };

        canvas.style.opacity = "1";
        window.addEventListener("pointermove", handlePointerMove, { passive: true });
        animationFrame = window.requestAnimationFrame(renderFrame);
      } catch (error) {
        console.error("Hero liquid mask reveal initialization failed:", error);
        // The CSS background image stays visible if WebGL is unsupported.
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
      className="hero-liquid-background pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
      style={{ backgroundImage: "url('/image/Untitled%20Design.png')" }}
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full"
        style={{ opacity: 0, transition: "opacity 180ms ease" }}
      />
    </div>
  );
}
