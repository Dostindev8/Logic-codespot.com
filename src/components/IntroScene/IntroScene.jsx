import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import "./IntroScene.css";
import {
  CARIBBEAN_UV,
  CINEMA_MS,
  EARTH_RADIUS,
  SD_LAT,
  SD_LON,
  cinemaSample,
  earthMaps,
  latLonToLocal,
  pickEarthQuality,
  restCameraDistance,
  featuredCometLane,
  featuredCometPoint,
} from "./cinematic";

const SUN_DIR = new THREE.Vector3(-1.0, 0.5, 1.0).normalize();
const FOV = 45;
const TMP_TRAVEL = new THREE.Vector3();
const TMP_BACK = new THREE.Vector3();
const TMP_TAIL_Y = new THREE.Vector3(0, 1, 0);
const TMP_SUN_DIST = new THREE.Vector3();
const TMP_SUN_DIR = new THREE.Vector3();
const TMP_EARTH_SCREEN = new THREE.Vector3();
const TMP_SUN_SCREEN = new THREE.Vector3();

const NOISE_GLSL = `
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p = p * 2.07 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }
`;

function makeStarMaterial(twinkle) {
  return new THREE.ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      pixelRatio: { value: 1 },
      streak: { value: 0 },
      twinkle: { value: twinkle },
    },
    vertexShader: `
      attribute float size;
      attribute vec3 color;
      attribute float phase;
      varying vec3 vColor;
      varying float vTwinkle;
      uniform float time;
      uniform float pixelRatio;
      uniform float streak;
      uniform float twinkle;
      void main() {
        vColor = color;
        float wave = sin(time * (0.7 + phase * 1.6) + phase * 12.0);
        vTwinkle = mix(1.0, 0.62 + 0.38 * wave, twinkle * step(0.82, phase));
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * pixelRatio * vTwinkle * (1.0 + streak * 1.8) * (280.0 / max(1.0, -mvPosition.z));
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      varying float vTwinkle;
      uniform float streak;
      void main() {
        vec2 p = gl_PointCoord - vec2(0.5);
        p.y *= mix(1.0, 0.28, streak);
        float dist = length(p);
        float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
        gl_FragColor = vec4(vColor, alpha * 0.92 * vTwinkle);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

const sunMaterial = new THREE.ShaderMaterial({
  uniforms: { time: { value: 0 } },
  vertexShader: `
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vPos;
    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      vPos = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float time;
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vPos;
    ${NOISE_GLSL}
    void main() {
      vec2 flow = vPos.xy * 0.22 + vec2(time * 0.012, -time * 0.008);
      float gran = fbm(flow) * 0.5 + fbm(flow * 2.4 + 3.1) * 0.32 + fbm(flow * 5.1 - 1.7) * 0.18;
      float mu = max(dot(normalize(vNormal), vec3(0.0, 0.0, 1.0)), 0.0);
      float limb = pow(mu, 0.48);
      vec3 core = vec3(1.0, 0.97, 0.82);
      vec3 mid = vec3(1.0, 0.58, 0.14);
      vec3 edge = vec3(0.62, 0.16, 0.02);
      vec3 col = mix(edge, mix(mid, core, smoothstep(0.28, 0.82, gran)), limb);
      col *= 0.78 + (gran - 0.45) * 0.55;
      col = min(col, vec3(1.0, 0.94, 0.74));
      gl_FragColor = vec4(col, 1.0);
    }
  `,
});

function makeCoronaMaterial(power, strength) {
  return new THREE.ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      power: { value: power },
      strength: { value: strength },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vPos;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 vNormal;
      varying vec3 vPos;
      uniform float time;
      uniform float power;
      uniform float strength;
      ${NOISE_GLSL}
      void main() {
        float rim = pow(1.0 - max(dot(normalize(vNormal), vec3(0.0, 0.0, 1.0)), 0.0), power);
        float n = fbm(vPos.xy * 0.08 + time * 0.03);
        float breath = 0.92 + 0.08 * sin(time * 0.9);
        float corona = rim * (0.55 + n * 0.7) * breath * strength;
        vec3 col = mix(vec3(1.0, 0.42, 0.08), vec3(1.0, 0.78, 0.32), n);
        gl_FragColor = vec4(col, corona);
      }
    `,
    transparent: true,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
}

const coronaBillboardMaterial = new THREE.ShaderMaterial({
  uniforms: { time: { value: 0 } },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    varying vec2 vUv;
    uniform float time;
    ${NOISE_GLSL}
    void main() {
      vec2 p = vUv - 0.5;
      float d = length(p) * 2.0;
      float n = fbm(p * 3.4 + time * 0.02);
      float breath = 0.94 + 0.06 * sin(time * 0.85);
      float corona = (1.0 - smoothstep(0.18, 1.0, d)) * (0.42 + n * 0.28) * breath;
      corona *= smoothstep(0.16, 0.42, d);
      vec3 col = mix(vec3(1.0, 0.34, 0.05), vec3(1.0, 0.7, 0.26), 1.0 - d);
      gl_FragColor = vec4(col, corona);
    }
  `,
  transparent: true,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
});

const flareMaterial = new THREE.ShaderMaterial({
  uniforms: {
    fade: { value: 1 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    varying vec2 vUv;
    uniform float fade;
    void main() {
      vec2 p = vUv - 0.5;
      float streak = exp(-pow(p.y * 28.0, 2.0)) * exp(-pow(p.x * 3.2, 2.0));
      float core = exp(-dot(p, p) * 36.0);
      float alpha = (streak * 0.16 + core * 0.08) * fade;
      gl_FragColor = vec4(1.0, 0.72, 0.32, alpha);
    }
  `,
  transparent: true,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
  depthTest: false,
});

const earthMaterial = new THREE.ShaderMaterial({
  uniforms: {
    dayTexture: { value: null },
    nightTexture: { value: null },
    specularMap: { value: null },
    caribbeanTexture: { value: null },
    caribbeanMix: { value: 0 },
    sunDirection: { value: SUN_DIR.clone() },
  },
  vertexShader: `
    uniform vec3 sunDirection;
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vSunDir;
    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      vSunDir = normalize((viewMatrix * vec4(sunDirection, 0.0)).xyz);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D dayTexture;
    uniform sampler2D nightTexture;
    uniform sampler2D specularMap;
    uniform sampler2D caribbeanTexture;
    uniform float caribbeanMix;
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vSunDir;

    void main() {
      vec3 dayRGB = texture2D(dayTexture, vUv).rgb;
      if (caribbeanMix > 0.001) {
        float u0 = ${CARIBBEAN_UV.u0.toFixed(6)};
        float u1 = ${CARIBBEAN_UV.u1.toFixed(6)};
        float v0 = ${CARIBBEAN_UV.v0.toFixed(6)};
        float v1 = ${CARIBBEAN_UV.v1.toFixed(6)};
        float fu = smoothstep(u0, u0 + 0.012, vUv.x) * (1.0 - smoothstep(u1 - 0.012, u1, vUv.x));
        float fv = smoothstep(v0, v0 + 0.012, vUv.y) * (1.0 - smoothstep(v1 - 0.012, v1, vUv.y));
        float region = fu * fv * caribbeanMix;
        if (region > 0.001) {
          vec2 cuv = vec2((vUv.x - u0) / (u1 - u0), (vUv.y - v0) / (v1 - v0));
          dayRGB = mix(dayRGB, texture2D(caribbeanTexture, cuv).rgb, region);
        }
      }

      float luma = dot(dayRGB, vec3(0.299, 0.587, 0.114));
      dayRGB = mix(vec3(luma), dayRGB, 1.18);
      dayRGB *= 1.12;

      vec3 nightRGB = texture2D(nightTexture, vUv).rgb * vec3(1.15, 1.02, 0.82) * 1.55;
      float ndl = dot(normalize(vNormal), normalize(vSunDir));
      float day = smoothstep(-0.22, 0.42, ndl);
      vec3 fill = dayRGB * 0.64;
      vec3 lit = dayRGB * (0.88 + 0.34 * max(ndl, 0.0));
      vec3 surface = mix(fill, lit, day);
      vec3 finalColor = mix(nightRGB + dayRGB * 0.28, surface, day);

      float dusk = smoothstep(-0.08, 0.12, ndl) * (1.0 - smoothstep(0.12, 0.38, ndl));
      finalColor += vec3(0.42, 0.18, 0.08) * dusk * 0.28;

      float ocean = texture2D(specularMap, vUv).r;
      vec3 halfDir = normalize(vSunDir + vec3(0.0, 0.0, 1.0));
      float spec = pow(max(dot(normalize(vNormal), halfDir), 0.0), 42.0);
      finalColor += vec3(0.72, 0.86, 1.0) * ocean * spec * day * 0.55;

      gl_FragColor = vec4(finalColor, 1.0);
    }
  `,
});

function makeColorTex(r, g, b) {
  const tex = new THREE.DataTexture(new Uint8Array([r, g, b, 255]), 1, 1);
  tex.needsUpdate = true;
  return tex;
}

earthMaterial.uniforms.dayTexture.value = makeColorTex(18, 90, 200);
earthMaterial.uniforms.nightTexture.value = makeColorTex(2, 8, 24);
earthMaterial.uniforms.specularMap.value = makeColorTex(30, 30, 40);
earthMaterial.uniforms.caribbeanTexture.value = makeColorTex(18, 70, 140);

const atmosphereMaterial = new THREE.ShaderMaterial({
  uniforms: {
    sunDirection: { value: SUN_DIR.clone() },
  },
  vertexShader: `
    uniform vec3 sunDirection;
    varying vec3 vNormal;
    varying vec3 vView;
    varying vec3 vSunDir;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      vView = normalize(-mv.xyz);
      vSunDir = normalize((viewMatrix * vec4(sunDirection, 0.0)).xyz);
      gl_Position = projectionMatrix * mv;
    }
  `,
  fragmentShader: `
    varying vec3 vNormal;
    varying vec3 vView;
    varying vec3 vSunDir;
    void main() {
      float fresnel = pow(1.0 - max(dot(normalize(vView), normalize(vNormal)), 0.0), 2.35);
      float lit = smoothstep(-0.35, 0.7, dot(normalize(vNormal), normalize(vSunDir)));
      float glow = fresnel * (0.05 + 0.95 * lit);
      vec3 color = mix(vec3(0.12, 0.28, 0.62), vec3(0.48, 0.76, 1.0), lit);
      gl_FragColor = vec4(color, glow * 0.78);
    }
  `,
  transparent: true,
  side: THREE.FrontSide,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
});

const cometMaterial = new THREE.ShaderMaterial({
  uniforms: { time: { value: 0 } },
  vertexShader: `
    varying vec3 vNormal;
    varying vec3 vPos;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      vPos = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float time;
    varying vec3 vNormal;
    varying vec3 vPos;
    ${NOISE_GLSL}
    void main() {
      float rock = fbm(vPos.xy * 6.0 + vPos.z * 3.0);
      float front = smoothstep(-0.15, 0.85, normalize(vNormal).y);
      vec3 dark = vec3(0.16, 0.13, 0.12);
      vec3 hot = vec3(1.0, 0.72, 0.38);
      vec3 col = mix(dark, vec3(0.42, 0.34, 0.28), rock);
      col = mix(col, hot, front * (0.45 + rock * 0.4));
      gl_FragColor = vec4(col, 1.0);
    }
  `,
});

const skyMaterial = new THREE.ShaderMaterial({
  uniforms: { time: { value: 0 } },
  vertexShader: `
    varying vec3 vPos;
    void main() {
      vPos = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    varying vec3 vPos;
    uniform float time;
    ${NOISE_GLSL}
    void main() {
      vec3 dir = normalize(vPos);
      float band = abs(dot(dir, normalize(vec3(0.42, 0.78, -0.46))));
      float milky = pow(1.0 - smoothstep(0.02, 0.22, band), 1.6);
      float n = fbm(dir.xy * 3.4 + dir.z);
      milky *= 0.35 + n * 0.65;
      float dither = (hash(gl_FragCoord.xy) - 0.5) / 255.0;
      vec3 space = vec3(0.012, 0.016, 0.028) + vec3(0.045, 0.05, 0.07) * (dir.y * 0.5 + 0.5);
      vec3 col = space + vec3(0.16, 0.14, 0.18) * milky * 0.22;
      gl_FragColor = vec4(col + dither, 1.0);
    }
  `,
  side: THREE.BackSide,
  depthWrite: false,
});

function useStarLayer(count, radiusMin, radiusSpan, sizeMin, sizeSpan, warmBias) {
  return useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i += 1) {
      const r = radiusMin + Math.random() * radiusSpan;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      sizes[i] = sizeMin + Math.random() * Math.random() * sizeSpan;
      const temp = Math.random();
      colors[i * 3] = temp > warmBias ? 1 : 0.72 + temp * 0.2;
      colors[i * 3 + 1] = 0.78 + Math.random() * 0.18;
      colors[i * 3 + 2] = temp > 0.55 ? 0.82 : 1;
      phases[i] = Math.random();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.setAttribute("phase", new THREE.BufferAttribute(phases, 1));
    return geo;
  }, [count, radiusMin, radiusSpan, sizeMin, sizeSpan, warmBias]);
}

function StarsBackground({ streakRef, mobile }) {
  const far = useStarLayer(mobile ? 900 : 1600, 180, 160, 0.35, 1.1, 0.7);
  const mid = useStarLayer(mobile ? 420 : 780, 110, 70, 0.7, 1.6, 0.55);
  const near = useStarLayer(mobile ? 90 : 180, 70, 40, 1.2, 2.2, 0.4);
  const farMat = useMemo(() => makeStarMaterial(0.35), []);
  const midMat = useMemo(() => makeStarMaterial(0.7), []);
  const nearMat = useMemo(() => makeStarMaterial(1), []);
  const farRef = useRef();
  const midRef = useRef();
  const nearRef = useRef();

  useEffect(() => () => {
    far.dispose();
    mid.dispose();
    near.dispose();
    farMat.dispose();
    midMat.dispose();
    nearMat.dispose();
  }, [far, mid, near, farMat, midMat, nearMat]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const pr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
    [farMat, midMat, nearMat].forEach((mat) => {
      mat.uniforms.time.value = t;
      mat.uniforms.streak.value = streakRef.current;
      mat.uniforms.pixelRatio.value = pr;
    });
    if (farRef.current) farRef.current.rotation.y = t * 0.002;
    if (midRef.current) midRef.current.rotation.y = t * 0.0045;
    if (nearRef.current) nearRef.current.rotation.y = t * 0.008;
  });

  return (
    <group>
      <mesh material={skyMaterial}>
        <sphereGeometry args={[420, 32, 24]} />
      </mesh>
      <points ref={farRef} geometry={far} material={farMat} />
      <points ref={midRef} geometry={mid} material={midMat} />
      <points ref={nearRef} geometry={near} material={nearMat} />
    </group>
  );
}

const TMP_NDC = new THREE.Vector3();
const TMP_POINT = new THREE.Vector3();
const TMP_PREV = new THREE.Vector3();

function viewportPoint(camera, xPct, yPct, distance, target = TMP_POINT) {
  TMP_NDC.set((xPct / 100) * 2 - 1, -((yPct / 100) * 2 - 1), 0.5);
  TMP_NDC.unproject(camera);
  TMP_NDC.sub(camera.position).normalize();
  return target.copy(camera.position).addScaledVector(TMP_NDC, distance);
}

function desiredSun(size) {
  const portrait = size.height > size.width && size.height >= 500;
  if (portrait) return { x: 20, y: 18, diam: 0.16 * size.width };
  return { x: 13, y: 43, diam: 0.12 * size.height };
}

function Comet({ position, velocity, scale, featured, cinemaRef }) {
  const ref = useRef();
  const rockRef = useRef();
  const tailGroup = useRef();
  const tailRef = useRef();
  const rotationRef = useRef([0, 0, 0]);
  const flight = useRef({ elapsed: 0, free: false, vel: new THREE.Vector3() });
  const rock = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(featured ? 0.34 : 0.22, 1);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i += 1) {
      const n = 0.82 + ((Math.sin(i * 12.9898) * 43758.5453) % 1) * 0.28;
      pos.setXYZ(i, pos.getX(i) * n, pos.getY(i) * (0.9 + (i % 3) * 0.05), pos.getZ(i) * n);
    }
    geo.computeVertexNormals();
    return geo;
  }, [featured]);

  useEffect(() => () => rock.dispose(), [rock]);

  useEffect(() => {
    const direction = velocity.clone().normalize();
    const quaternion = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction,
    );
    const euler = new THREE.Euler().setFromQuaternion(quaternion);
    rotationRef.current = [euler.x, euler.y, euler.z];
  }, [velocity]);

  useFrame(({ camera, size }, delta) => {
    if (!ref.current) return;
    const step = Math.min(Math.max(delta, 0), 0.05);
    if (rockRef.current) {
      rockRef.current.rotation.x += step * (featured ? 0.42 : 0.28);
      rockRef.current.rotation.y += step * (featured ? 0.7 : 0.46);
    }
    const distScale = Math.max(1, camera.position.length() / 22);
    ref.current.scale.setScalar(scale * distScale * (featured ? 1.05 : 0.85));

    if (featured) {
      const dist = Math.max(3.2, camera.position.length() - EARTH_RADIUS - 1.8);
      if (cinemaRef.current) {
        if (!flight.current.free) {
          flight.current.free = true;
          if (flight.current.vel.lengthSq() < 1e-6) flight.current.vel.set(-1.8, -1.1, 0.35);
        }
        ref.current.position.addScaledVector(flight.current.vel, step);
        TMP_TRAVEL.copy(flight.current.vel);
      } else {
        flight.current.free = false;
        flight.current.elapsed += step * 1000;
        const point = featuredCometPoint(size.width, size.height, flight.current.elapsed);
        const lane = featuredCometLane(size.width, size.height);
        TMP_PREV.copy(ref.current.position);
        ref.current.position.copy(viewportPoint(camera, point.x, point.y, dist));
        flight.current.vel.copy(ref.current.position).sub(TMP_PREV).divideScalar(Math.max(step, 1 / 120));
        if (flight.current.vel.lengthSq() < 1e-8) {
          viewportPoint(camera, lane.end.x, lane.end.y, dist, TMP_TRAVEL);
          TMP_TRAVEL.sub(ref.current.position);
        } else {
          TMP_TRAVEL.copy(flight.current.vel);
        }
      }
      if (TMP_TRAVEL.lengthSq() > 1e-8) {
        TMP_TRAVEL.normalize();
        if (tailGroup.current) {
          TMP_BACK.copy(TMP_TRAVEL).multiplyScalar(-1);
          tailGroup.current.quaternion.setFromUnitVectors(TMP_TAIL_Y, TMP_BACK);
        }
      }
      return;
    }

    TMP_TRAVEL.copy(velocity).normalize();
    if (tailGroup.current) {
      TMP_BACK.copy(TMP_TRAVEL).multiplyScalar(-1);
      tailGroup.current.quaternion.setFromUnitVectors(TMP_TAIL_Y, TMP_BACK);
    }
    ref.current.position.addScaledVector(velocity, step * 60);
    if (
      ref.current.position.x < -100
      || ref.current.position.z > -8
      || ref.current.position.y < -50
    ) {
      ref.current.position.set(
        100 + Math.random() * 50,
        (Math.random() - 0.5) * 50 + 20,
        -150 + Math.random() * 50,
      );
    }
  });

  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh ref={rockRef} geometry={rock} material={cometMaterial} />
      <group ref={tailGroup}>
      <mesh position={[0, 0.55, 0]}>
        <coneGeometry args={[0.18, 0.9, 12]} />
        <meshBasicMaterial color="#fff1c9" transparent opacity={0.7} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh position={[0, 1.35, 0]}>
        <coneGeometry args={[0.32, 1.7, 14]} />
        <meshBasicMaterial color="#c5e8ff" transparent opacity={0.28} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <points ref={tailRef} position={[0, 0.15, 0]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[new Float32Array([0.05, 0.35, 0.02, -0.06, 0.8, -0.02, 0.03, 1.25, 0.03, -0.04, 1.7, -0.01, 0.06, 2.15, 0.02]), 3]}
          />
        </bufferGeometry>
        <pointsMaterial color="#fff4d2" size={0.07} transparent opacity={0.78} depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
      </group>
    </group>
  );
}

function Comets({ cinemaRef }) {
  const comets = useMemo(() => {
    return Array.from({ length: 6 }).map((_, index) => ({
      position: new THREE.Vector3(
        100 + Math.random() * 100,
        (Math.random() - 0.5) * 80,
        -100 + Math.random() * 50,
      ),
      velocity: new THREE.Vector3(
        -1.5 - Math.random() * 1.5,
        -0.5 - Math.random() * 0.5,
        1.0 + Math.random() * 1.5,
      ).multiplyScalar(0.5),
      scale: (Math.random() * 0.5 + 0.5) * (index === 0 ? 1.15 : 0.72 + index * 0.06),
      featured: index === 0,
    }));
  }, []);

  return (
    <group>
      {comets.map((props, i) => <Comet key={i} {...props} cinemaRef={cinemaRef} />)}
    </group>
  );
}

function SolarSystem({ cinemaRef, mobile, lightRef }) {
  const group = useRef();
  const flare = useRef();
  const corona = useRef();
  const frozen = useRef(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    sunMaterial.uniforms.time.value = t;
    coronaBillboardMaterial.uniforms.time.value = t;
    skyMaterial.uniforms.time.value = t;
    cometMaterial.uniforms.time.value = t;

    const camera = state.camera;
    const size = state.size;
    if (!group.current) return;

    if (cinemaRef.current) {
      if (!frozen.current) frozen.current = group.current.position.clone();
      group.current.position.copy(frozen.current);
    } else {
      frozen.current = null;
      const dist = camera.position.distanceTo(TMP_SUN_DIST.set(0, 0, 0)) * 1.22;
      const target = desiredSun(size);
      group.current.position.copy(viewportPoint(camera, target.x, target.y, dist));
      const radius = (target.diam / Math.max(size.height, 1)) * dist * Math.tan((FOV * Math.PI) / 360);
      group.current.scale.setScalar(Math.max(radius, 0.4));
      TMP_SUN_DIR.copy(group.current.position).normalize();
      SUN_DIR.copy(TMP_SUN_DIR);
      earthMaterial.uniforms.sunDirection.value.copy(TMP_SUN_DIR);
      atmosphereMaterial.uniforms.sunDirection.value.copy(TMP_SUN_DIR);
      if (lightRef.current) lightRef.current.position.copy(TMP_SUN_DIR).multiplyScalar(40);
      TMP_EARTH_SCREEN.set(0, 0, 0).project(camera);
      TMP_SUN_SCREEN.copy(group.current.position).project(camera);
      const gap = Math.hypot(TMP_EARTH_SCREEN.x - TMP_SUN_SCREEN.x, TMP_EARTH_SCREEN.y - TMP_SUN_SCREEN.y);
      flareMaterial.uniforms.fade.value = THREE.MathUtils.clamp((gap - 0.28) / 0.42, 0, 1) * 0.38;
    }
    if (flare.current) flare.current.quaternion.copy(camera.quaternion);
    if (corona.current) corona.current.quaternion.copy(camera.quaternion);
  });

  return (
    <group ref={group} position={[-200, 0, -500]}>
      <mesh material={sunMaterial}>
        <sphereGeometry args={[1, mobile ? 32 : 64, mobile ? 32 : 64]} />
      </mesh>
      <mesh ref={corona} material={coronaBillboardMaterial}>
        <planeGeometry args={[mobile ? 3.1 : 3.6, mobile ? 3.1 : 3.6]} />
      </mesh>
      <mesh ref={flare} material={flareMaterial} position={[0, 0, 0.2]}>
        <planeGeometry args={[3.4, 0.42]} />
      </mesh>
    </group>
  );
}

function fitCameraScale(aspect) {
  if (!Number.isFinite(aspect) || aspect >= 1) return 1;
  const vHalf = THREE.MathUtils.degToRad(22.5);
  const hHalf = Math.atan(Math.tan(vHalf) * Math.max(aspect, 0.4));
  const needed = (5.6 * 1.18) / Math.tan(hHalf);
  return Math.max(1, needed / 11);
}

function configureTex(tex, anisotropy) {
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

function Earth({ onTexturesLoaded, earthApi }) {
  const earthRef = useRef();
  const cloudsRef = useRef();

  useEffect(() => {
    earthApi.current.mesh = earthRef.current;
    earthApi.current.clouds = cloudsRef.current;
  });

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let cancelled = false;
    const loaded = [];
    const quality = pickEarthQuality(
      window.innerWidth,
      navigator.hardwareConcurrency,
      navigator.deviceMemory,
    );
    const maps = earthMaps(quality);
    const fallback = earthMaps("4k");
    const jobs = [
      ["day", maps.day, fallback.day],
      ["night", maps.night, fallback.night],
      ["specular", maps.specular, fallback.specular],
      ["clouds", maps.clouds, maps.clouds],
      ["caribbean", maps.caribbean, maps.caribbean],
    ];
    let settled = 0;

    const finish = () => {
      settled += 1;
      if (!cancelled && settled >= jobs.length) onTexturesLoaded();
    };

    const timeout = window.setTimeout(() => {
      if (!cancelled) onTexturesLoaded();
    }, 10000);

    const apply = (key, tex) => {
            if (key === "day") {
              earthMaterial.uniforms.dayTexture.value = tex;
              earthMaterial.needsUpdate = true;
            }
      if (key === "night") earthMaterial.uniforms.nightTexture.value = tex;
      if (key === "specular") earthMaterial.uniforms.specularMap.value = tex;
      if (key === "caribbean") {
        earthMaterial.uniforms.caribbeanTexture.value = tex;
        earthApi.current.caribbeanReady = true;
      }
      if (key === "clouds" && cloudsRef.current) {
        cloudsRef.current.material.map = tex;
        cloudsRef.current.material.transparent = true;
        cloudsRef.current.material.needsUpdate = true;
      }
    };

    jobs.forEach(([key, url, backup]) => {
      const load = (src, canFallback) => {
        loader.load(
          src,
          (tex) => {
            if (cancelled) {
              tex.dispose();
              return;
            }
            loaded.push(tex);
            if (key === "specular") tex.colorSpace = THREE.NoColorSpace;
            else configureTex(tex, 8);
            if (key === "specular") {
              tex.anisotropy = 4;
              tex.needsUpdate = true;
            }
            apply(key, tex);
            finish();
          },
          undefined,
          () => {
            if (canFallback && backup !== url) load(backup, false);
            else finish();
          },
        );
      };
      load(url, true);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      loaded.forEach((tex) => tex.dispose());
    };
  }, [earthApi, onTexturesLoaded]);

  useFrame(() => {
    if (!earthApi.current.spin) return;
    if (earthRef.current) earthRef.current.rotation.y += 0.001;
    if (cloudsRef.current) cloudsRef.current.rotation.y += 0.00135;
  });

  return (
    <group>
      <mesh
        ref={earthRef}
        material={earthMaterial}
        rotation={[0, 0, THREE.MathUtils.degToRad(23.5)]}
      >
        <sphereGeometry args={[EARTH_RADIUS, 96, 96]} />
      </mesh>
      <mesh ref={cloudsRef} rotation={[0, 0, THREE.MathUtils.degToRad(23.5)]}>
        <sphereGeometry args={[EARTH_RADIUS + 0.045, 64, 64]} />
        <meshPhongMaterial transparent opacity={0.42} depthWrite={false} />
      </mesh>
      <mesh material={atmosphereMaterial}>
        <sphereGeometry args={[EARTH_RADIUS + 0.16, 64, 64]} />
      </mesh>
    </group>
  );
}

function slerpDirection(from, to, t) {
  const a = from.clone().normalize();
  const b = to.clone().normalize();
  if (a.dot(b) < -0.999) b.x += 0.001;
  const q = new THREE.Quaternion().setFromUnitVectors(a, b.normalize());
  const step = new THREE.Quaternion().identity().slerp(q, t);
  return a.applyQuaternion(step).normalize();
}

function CameraManager({ onShowUI, earthApi, cinemaRef, streakRef, onCinemaFrame, onCinemaDone }) {
  const { camera, size } = useThree();
  const earthPos = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  const orbitState = useRef({ angle: 0, elevation: 0.1, radius: 25 });
  const cinema = useRef(null);
  const finished = useRef(false);
  const timelineRef = useRef(null);

  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1);
    const frame = fitCameraScale(aspect);
    const rest = restCameraDistance(FOV, aspect);
    orbitState.current = { angle: 0, elevation: 0.1, radius: rest };
    camera.near = 0.08;
    camera.far = 2000;
    camera.position.set(0, 0, Math.max(50 * frame, rest * 1.35));
    camera.lookAt(earthPos);
    camera.updateProjectionMatrix();

    const masterTimeline = gsap.timeline({ paused: true });
    masterTimeline.to(camera.position, {
      z: rest * 1.08,
      x: rest * 0.08,
      y: rest * 0.03,
      duration: 4,
      ease: "power2.inOut",
      onUpdate: () => camera.lookAt(earthPos),
    }, 1);
    masterTimeline.to(orbitState.current, {
      angle: Math.PI * 0.15,
      radius: rest,
      duration: 4.5,
      ease: "power1.inOut",
      onUpdate: () => {
        camera.position.x = Math.cos(orbitState.current.angle) * orbitState.current.radius;
        camera.position.y = orbitState.current.elevation * orbitState.current.radius;
        camera.position.z = Math.sin(orbitState.current.angle) * orbitState.current.radius;
        camera.lookAt(earthPos);
      },
    }, 4.5);
    masterTimeline.call(() => onShowUI(), null, 6);
    masterTimeline.play();
    timelineRef.current = masterTimeline;
    return () => {
      masterTimeline.kill();
      if (timelineRef.current === masterTimeline) timelineRef.current = null;
    };
  }, [camera, earthPos, onShowUI, size.height, size.width]);

  useFrame(() => {
    const start = cinemaRef.current;
    if (!start || finished.current) return;
    const mesh = earthApi.current.mesh;
    if (!mesh) return;

    if (!cinema.current) {
      timelineRef.current?.kill();
      timelineRef.current = null;
      earthApi.current.spin = false;
      mesh.updateWorldMatrix(true, false);
      const local = latLonToLocal(SD_LAT, SD_LON, 1);
      const world = new THREE.Vector3(local.x, local.y, local.z).applyMatrix3(
        new THREE.Matrix3().getNormalMatrix(mesh.matrixWorld),
      ).normalize();
      cinema.current = {
        startDir: camera.position.clone().normalize(),
        targetDir: world,
        h0: Math.max(0.8, camera.position.length() - EARTH_RADIUS),
      };
    }

    const elapsed = performance.now() - start;
    const sample = cinemaSample(elapsed, cinema.current.h0);
    const dir = slerpDirection(cinema.current.startDir, cinema.current.targetDir, sample.align);
    const dist = Math.max(sample.distance, EARTH_RADIUS + 0.2);
    camera.position.copy(dir.multiplyScalar(dist));
    if (sample.shake) {
      camera.position.x += Math.sin(elapsed * 0.045) * sample.shake;
      camera.position.y += Math.cos(elapsed * 0.038) * sample.shake * 0.6;
    }
    camera.near = Math.max(0.04, (camera.position.length() - EARTH_RADIUS) * 0.18);
    camera.updateProjectionMatrix();
    camera.lookAt(earthPos);

    const close = THREE.MathUtils.clamp((9.2 - camera.position.length()) / 3.2, 0, 1);
    earthMaterial.uniforms.caribbeanMix.value = earthApi.current.caribbeanReady ? close : 0;
    streakRef.current = sample.streak;
    onCinemaFrame(sample);

    if (sample.done) {
      finished.current = true;
      onCinemaDone();
    }
  });

  return null;
}

function webglAvailable() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"));
  } catch {
    return false;
  }
}

function IntroFallback({ onEnter, reduceMotion }) {
  return (
    <div className="intro-fallback">
      <img src="/images/planets/earth_day_2k.jpg" alt="" className="intro-fallback__earth" />
      <img src="/LCS.png" alt="Logic Code Spot" className="intro-logo__img" />
      <p className="intro-typing">Bienvenido a Logic Code Spot</p>
      <p className="intro-subtitle visible">Software Solutions · Santo Domingo, RD</p>
      <button type="button" className="intro-cta intro-cta--visible" onClick={onEnter}>
        <span className="intro-cta__text">Acceder al Sistema</span>
        <span className="intro-cta__arrow">→</span>
      </button>
      <button type="button" className="intro-skip" onClick={onEnter}>Saltar intro ↓</button>
    </div>
  );
}

export default function IntroScene({ onComplete }) {
  const [uiVisible, setUiVisible] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [showButton, setShowButton] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isEntering, setIsEntering] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [fallback, setFallback] = useState(() => typeof window !== "undefined" && !webglAvailable());
  const [reduceMotion, setReduceMotion] = useState(false);
  const [veil, setVeil] = useState(0);
  const [fade, setFade] = useState(0);
  const [uiFade, setUiFade] = useState(1);

  const fullText = "Bienvenido a Logic Code Spot";
  const markReady = useCallback(() => setReady(true), []);
  const earthApi = useRef({ mesh: null, clouds: null, spin: true, caribbeanReady: false });
  const cinemaRef = useRef(0);
  const streakRef = useRef(0);
  const lightRef = useRef(null);
  const canvasRef = useRef(null);
  const completedRef = useRef(false);
  const finishOnce = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    import("../sections/Portfolio");
    import("../sections/Testimonials");
  }, []);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => () => {
    const canvas = canvasRef.current;
    if (canvas && canvas.__lcsLost) {
      canvas.removeEventListener("webglcontextlost", canvas.__lcsLost);
    }
  }, []);

  useEffect(() => {
    if (!uiVisible || reduceMotion || fallback) return undefined;
    let i = 0;
    const timer = setInterval(() => {
      setTypedText(fullText.slice(0, i));
      i += 1;
      if (i > fullText.length) {
        clearInterval(timer);
        setTimeout(() => setShowButton(true), 200);
      }
    }, 45);
    return () => clearInterval(timer);
  }, [uiVisible, reduceMotion, fallback]);

  useEffect(() => {
    if (reduceMotion || fallback) {
      setLoaded(true);
      setUiVisible(true);
      setTypedText(fullText);
      setShowButton(true);
      setProgress(100);
      return undefined;
    }
    let interval;
    if (!loaded) {
      interval = setInterval(() => {
        setProgress((p) => {
          if (p >= 100) {
            clearInterval(interval);
            return 100;
          }
          return Math.min(100, p + (ready ? 10 : 3));
        });
      }, 32);
    }
    return () => clearInterval(interval);
  }, [ready, loaded, reduceMotion, fallback]);

  useEffect(() => {
    if (progress === 100 && !loaded) {
      const t = setTimeout(() => setLoaded(true), 180);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [progress, loaded]);

  const skipNow = useCallback(() => {
    if (completedRef.current) return;
    setIsEntering(true);
    finishOnce();
  }, [finishOnce]);

  const handleEnter = useCallback(() => {
    if (isEntering || completedRef.current) return;
    if (!ready && !fallback && !reduceMotion) return;
    setIsEntering(true);
    if (reduceMotion || fallback) {
      setFade(1);
      window.setTimeout(finishOnce, 300);
      return;
    }
    cinemaRef.current = performance.now();
  }, [fallback, finishOnce, isEntering, ready, reduceMotion]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        skipNow();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [skipNow]);

  const onCinemaFrame = useCallback((sample) => {
    setUiFade(sample.ui);
    setVeil(sample.veil);
    setFade(sample.fade);
  }, []);

  const mobile = typeof window !== "undefined" && window.innerWidth < 768;
  const dprCap = mobile ? 1.5 : 2;

  if (fallback || reduceMotion) {
    return (
      <div className="intro-root" style={{ opacity: fade ? 0 : 1, transition: "opacity 300ms ease" }}>
        <IntroFallback onEnter={handleEnter} reduceMotion={reduceMotion} />
      </div>
    );
  }

  return (
    <div className="intro-root">
      <div className={`intro-loader${loaded ? " intro-loader--gone" : ""}`} aria-busy={!loaded} aria-live="polite">
        <img src="/LCS.png" alt="" className="intro-loader__logo" />
        <div className="intro-loader__track">
          <div className="intro-loader__bar" style={{ width: `${progress}%` }} />
        </div>
        <p className="intro-loader__label">Iniciando experiencia... {Math.floor(progress)}%</p>
      </div>

      <Canvas
        camera={{ position: [0, 0, 50], fov: FOV, near: 0.08, far: 2000 }}
        frameloop={tabHidden ? "never" : "always"}
        dpr={[1, dprCap]}
        gl={{ antialias: false, powerPreference: "high-performance", alpha: false }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          const onLost = (event) => {
            event.preventDefault();
            setFallback(true);
          };
          canvas.__lcsLost = onLost;
          canvasRef.current = canvas;
          canvas.addEventListener("webglcontextlost", onLost);
        }}
      >
        <ambientLight intensity={0.42} color="#dbeafe" />
        <directionalLight ref={lightRef} position={[-1.0, 0.5, 1.0]} intensity={1.35} color="#fff7ed" />
        <StarsBackground streakRef={streakRef} mobile={mobile} />
        <SolarSystem cinemaRef={cinemaRef} mobile={mobile} lightRef={lightRef} />
        <Comets cinemaRef={cinemaRef} />
        <Earth onTexturesLoaded={markReady} earthApi={earthApi} />
        {loaded && (
          <CameraManager
            onShowUI={() => setUiVisible(true)}
            earthApi={earthApi}
            cinemaRef={cinemaRef}
            streakRef={streakRef}
            onCinemaFrame={onCinemaFrame}
            onCinemaDone={finishOnce}
          />
        )}
      </Canvas>

      <div
        className={`intro-ui ${uiVisible ? "intro-ui--visible" : ""}`}
        style={{ opacity: uiVisible ? uiFade : 0 }}
      >
        <div className="intro-logo">
          <img src="/LCS.png" alt="Logic Code Spot" className="intro-logo__img" />
        </div>
        <p className="intro-typing">
          {typedText}
          <span className="intro-cursor">|</span>
        </p>
        <p className={`intro-subtitle ${typedText.length >= fullText.length ? "visible" : ""}`}>
          Software Solutions · Santo Domingo, RD
        </p>
        <button
          type="button"
          className={`intro-cta ${showButton ? "intro-cta--visible" : ""}`}
          onClick={handleEnter}
          disabled={isEntering || !ready}
        >
          <span className="intro-cta__text">Acceder al Sistema</span>
          <span className="intro-cta__arrow">→</span>
        </button>
        <button type="button" className="intro-skip" onClick={skipNow}>
          Saltar intro ↓
        </button>
      </div>

      <div className="intro-veil" style={{ opacity: veil }} aria-hidden="true" />
      <div className="intro-fade" style={{ opacity: fade }} aria-hidden="true" />
    </div>
  );
}
