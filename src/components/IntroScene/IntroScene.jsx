import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import gsap from "gsap";
import "./IntroScene.css";

// ─── SHADERS Y GEOMETRÍAS (Fuera del render loop para optimizar) ───
const starMaterial = new THREE.ShaderMaterial({
  uniforms: {
    time: { value: 0 },
    pixelRatio: { value: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 1.5) : 1 },
    velocity: { value: new THREE.Vector3() },
  },
  vertexShader: `
    attribute float size;
    attribute vec3 color;
    varying vec3 vColor;
    uniform float time;
    uniform float pixelRatio;
    
    void main() {
      vColor = color;
      float twinkle = sin(time * 2.0 + position.x * 0.01 + position.y * 0.02) * 0.3 + 0.7;
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = size * pixelRatio * twinkle * (300.0 / -mvPosition.z);
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
  fragmentShader: `
    varying vec3 vColor;
    void main() {
      float dist = length(gl_PointCoord - vec2(0.5));
      float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
      float halo = 1.0 - smoothstep(0.3, 0.5, dist);
      gl_FragColor = vec4(vColor, alpha * 0.9 + halo * 0.3);
    }
  `,
  transparent: true,
  vertexColors: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
});

const sunMaterial = new THREE.ShaderMaterial({
  uniforms: {
    time: { value: 0 },
    color1: { value: new THREE.Color("#FFF4D0") },
    color2: { value: new THREE.Color("#FF8C00") },
    color3: { value: new THREE.Color("#FF4500") },
  },
  vertexShader: `
    varying vec2 vUv;
    varying vec3 vNormal;
    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float time;
    uniform vec3 color1;
    uniform vec3 color2;
    uniform vec3 color3;
    varying vec2 vUv;
    varying vec3 vNormal;
    
    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p) {
      vec2 i = floor(p); vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i+vec2(1,0)), f.x),
                 mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
    }
    
    void main() {
      float n = noise(vUv * 8.0 + time * 0.05) * 0.15;
      n += noise(vUv * 16.0 - time * 0.08) * 0.08;
      float limbDark = pow(max(dot(vNormal, vec3(0,0,1)), 0.0), 0.4);
      vec3 col = mix(color3, mix(color2, color1, n + 0.5), limbDark);
      col *= (1.0 + n * 0.3);
      gl_FragColor = vec4(col, 1.0);
    }
  `,
});

const coronaMaterial = new THREE.ShaderMaterial({
  uniforms: { time: { value: 0 } },
  vertexShader: `
    varying vec3 vNormal;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    varying vec3 vNormal;
    uniform float time;
    void main() {
      float corona = pow(1.0 - max(dot(vNormal, vec3(0,0,1)), 0.0), 3.5);
      corona *= 0.85 + sin(time * 0.8) * 0.15;
      gl_FragColor = vec4(1.0, 0.7, 0.2, corona * 0.6);
    }
  `,
  transparent: true,
  side: THREE.BackSide,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
});

const earthMaterial = new THREE.ShaderMaterial({
  uniforms: {
    dayTexture: { value: null },
    nightTexture: { value: null },
    normalMap: { value: null },
    specularMap: { value: null },
    sunDirection: { value: new THREE.Vector3(-1.0, 0.5, 1.0).normalize() },
    time: { value: 0 },
  },
  vertexShader: `
    uniform vec3 sunDirection;
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vSunDir;
    varying float vDayAmount;
    
    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      vSunDir = normalize((viewMatrix * vec4(sunDirection, 0.0)).xyz);
      vDayAmount = max(dot(vNormal, vSunDir), 0.0);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D dayTexture;
    uniform sampler2D nightTexture;
    uniform sampler2D normalMap;
    uniform sampler2D specularMap;
    uniform float time;
    
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vSunDir;
    varying float vDayAmount;
    
    void main() {
      vec4 dayColor   = texture2D(dayTexture, vUv);
      vec4 nightColor = texture2D(nightTexture, vUv);
      
      // Enhance Saturation and add slight blue/green tint
      vec3 dayRGB = dayColor.rgb;
      
      // Fallback color just in case texture doesn't load fully
      if (length(dayRGB) < 0.05) {
        dayRGB = vec3(0.05, 0.3, 0.8) + (vNormal * 0.1);
      } else {
        float luma = dot(dayRGB, vec3(0.299, 0.587, 0.114));
        dayRGB = mix(vec3(luma), dayRGB, 1.4); // 40% more saturation
        dayRGB *= vec3(0.9, 1.1, 1.25); // Vibrant blue/green tint
      }
      
      vec3 nightRGB = nightColor.rgb;
      // Boost city-light map on the dark side
      if (length(nightRGB) < 0.05) {
        nightRGB = vec3(0.0, 0.04, 0.09);
      } else {
        nightRGB = nightRGB * vec3(1.15, 0.95, 0.7) * 1.8;
      }

      float terminator = smoothstep(-0.05, 0.35, vDayAmount);
      float nightSide = 1.0 - smoothstep(0.0, 0.2, vDayAmount);

      vec3 finalColor = mix(
        nightRGB * nightSide,
        dayRGB * (0.85 + vDayAmount * 0.45),
        terminator
      );

      // Soft orange twilight band
      float dusk = smoothstep(0.0, 0.15, vDayAmount) * (1.0 - smoothstep(0.15, 0.4, vDayAmount));
      finalColor += vec3(0.55, 0.22, 0.08) * dusk * 0.35;

      float spec = texture2D(specularMap, vUv).r;
      float specular = pow(max(dot(reflect(-vSunDir, vNormal), vec3(0,0,1)), 0.0), 48.0);
      finalColor += vec3(0.75, 0.95, 1.0) * spec * specular * terminator * 0.7;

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
earthMaterial.uniforms.normalMap.value = makeColorTex(128, 128, 255);
earthMaterial.uniforms.specularMap.value = makeColorTex(30, 30, 40);

const atmosphereMaterial = new THREE.ShaderMaterial({
  uniforms: {
    sunDirection: { value: new THREE.Vector3(-1.0, 0.5, 1.0).normalize() },
  },
  vertexShader: `
    varying vec3 vNormal;
    varying vec3 vPosition;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform vec3 sunDirection;
    varying vec3 vNormal;
    varying vec3 vPosition;
    
    void main() {
      vec3 viewDir = normalize(-vPosition);
      float rim = 1.0 - max(dot(viewDir, vNormal), 0.0);
      float atmos = pow(rim, 3.2);
      
      vec3 atmosColor = vec3(0.1, 0.65, 1.0); // Richer cyan/blue for vivid Earth atmosphere
      vec3 sunDir = normalize(sunDirection);
      float sunAtmos = max(dot(vNormal, sunDir), 0.0);
      atmosColor = mix(atmosColor * 0.3, atmosColor, sunAtmos * 0.8 + 0.3);
      
      gl_FragColor = vec4(atmosColor, atmos * 1.0);
    }
  `,
  transparent: true,
  side: THREE.BackSide,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
});

// ─── COMPONENTES 3D ───

function StarsBackground() {
  const starsRef = useRef();
  useFrame(() => {
    if (starsRef.current) {
      starsRef.current.rotation.y += 0.0003;
      starsRef.current.rotation.x += 0.0001;
    }
  });
  return (
    <group ref={starsRef}>
      <Stars radius={320} depth={80} count={5500} factor={4.5} saturation={0.15} fade speed={0.6} />
    </group>
  );
}

function Comet({ position, velocity, scale }) {
  const ref = useRef();
  const rotationRef = useRef([0, 0, 0]);

  useEffect(() => {
    const direction = velocity.clone().normalize();
    const quaternion = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction,
    );
    const euler = new THREE.Euler().setFromQuaternion(quaternion);
    rotationRef.current = [euler.x, euler.y, euler.z];
  }, [velocity]);

  useFrame(() => {
    if (ref.current) {
      ref.current.position.add(velocity);
      if (ref.current.position.x < -100 || ref.current.position.z > 50 || ref.current.position.y < -50) {
        ref.current.position.set(
          100 + Math.random() * 50,
          (Math.random() - 0.5) * 50 + 20,
          -150 + Math.random() * 50
        );
      }
    }
  });

  return (
    <group ref={ref} position={position} rotation={rotationRef.current} scale={scale}>
      <mesh>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>
      <mesh position={[0, -3, 0]}>
        <cylinderGeometry args={[0.15, 0.0, 6, 16]} />
        <meshBasicMaterial color="#42f5e3" transparent opacity={0.3} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

function Comets() {
  const comets = useMemo(() => {
    return Array.from({ length: 6 }).map(() => ({
      position: new THREE.Vector3(
        100 + Math.random() * 100,
        (Math.random() - 0.5) * 80,
        -100 + Math.random() * 50
      ),
      velocity: new THREE.Vector3(
        -1.5 - Math.random() * 1.5,
        -0.5 - Math.random() * 0.5,
        1.0 + Math.random() * 1.5
      ).multiplyScalar(0.5),
      scale: Math.random() * 0.5 + 0.5
    }));
  }, []);

  return (
    <group>
      {comets.map((props, i) => <Comet key={i} {...props} />)}
    </group>
  );
}

function SolarSystem() {
  const sunRef = useRef();

  useFrame((state) => {
    sunMaterial.uniforms.time.value = state.clock.elapsedTime;
    coronaMaterial.uniforms.time.value = state.clock.elapsedTime;
  });

  const planets = [
    { name: "mercury", r: 0.4, color: "#b5b5b5", orbit: 40 },
    { name: "venus", r: 0.9, color: "#e8cda0", orbit: 65 },
    { name: "mars", r: 0.5, color: "#c1440e", orbit: 120 },
    { name: "jupiter", r: 3.5, color: "#c88b3a", orbit: 200 },
  ];

  const orbitGeometries = useMemo(() => {
    return planets.map((p) => {
      const orbitPoints = [];
      for (let j = 0; j <= 64; j++) {
        const angle = (j / 64) * Math.PI * 2;
        orbitPoints.push(
          new THREE.Vector3(
            Math.cos(angle) * p.orbit,
            0,
            Math.sin(angle) * p.orbit,
          ),
        );
      }
      return new THREE.BufferGeometry().setFromPoints(orbitPoints);
    });
  }, []);

  useEffect(() => {
    return () => orbitGeometries.forEach((g) => g.dispose());
  }, [orbitGeometries]);

  return (
    <group position={[-200, 0, -500]}>
      {/* Sun */}
      <mesh material={sunMaterial} ref={sunRef}>
        <sphereGeometry args={[15, 64, 64]} />
      </mesh>
      <mesh material={coronaMaterial}>
        <sphereGeometry args={[18, 32, 32]} />
      </mesh>

      {orbitGeometries.map((lineGeom, i) => (
        <line key={planets[i].name} geometry={lineGeom}>
          <lineBasicMaterial color={0xffffff} opacity={0.08} transparent />
        </line>
      ))}
    </group>
  );
}

const EARTH_TEXTURES = [
  "/images/planets/earth_atmos_2048.jpg",
  "/images/planets/earth_lights_2048.png",
  "/images/planets/earth_clouds_1024.png",
  "/images/planets/earth_normal_2048.jpg",
  "/images/planets/earth_specular_2048.jpg",
];

function fitCameraScale(aspect) {
  if (!Number.isFinite(aspect) || aspect >= 1) return 1;
  const vHalf = THREE.MathUtils.degToRad(22.5);
  const hHalf = Math.atan(Math.tan(vHalf) * Math.max(aspect, 0.4));
  const needed = (5.6 * 1.18) / Math.tan(hHalf);
  return Math.max(1, needed / 11);
}

function Earth({ onTexturesLoaded }) {
  const earthRef = useRef();
  const cloudsRef = useRef();

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let cancelled = false;
    let settled = 0;
    const textures = [];

    const finishOne = () => {
      settled += 1;
      if (!cancelled && settled >= EARTH_TEXTURES.length) onTexturesLoaded();
    };

    const fallback = window.setTimeout(() => {
      if (!cancelled) onTexturesLoaded();
    }, 8000);

    EARTH_TEXTURES.forEach((url, i) => {
      loader.load(
        url,
        (tex) => {
          if (cancelled) {
            tex.dispose();
            return;
          }
          textures[i] = tex;
          if (i === 0) earthMaterial.uniforms.dayTexture.value = tex;
          if (i === 1) earthMaterial.uniforms.nightTexture.value = tex;
          if (i === 2 && cloudsRef.current) {
            cloudsRef.current.material.map = tex;
            cloudsRef.current.material.needsUpdate = true;
          }
          if (i === 3) earthMaterial.uniforms.normalMap.value = tex;
          if (i === 4) earthMaterial.uniforms.specularMap.value = tex;
          finishOne();
        },
        undefined,
        () => finishOne(),
      );
    });

    return () => {
      cancelled = true;
      window.clearTimeout(fallback);
      textures.forEach((t) => t?.dispose());
    };
  }, [onTexturesLoaded]);

  useFrame((state) => {
    if (earthRef.current) earthRef.current.rotation.y += 0.001;
    if (cloudsRef.current) cloudsRef.current.rotation.y += 0.0012;
  });

  return (
    <group position={[0, 0, 0]}>
      {/* 64 segments = ~50K polygons vs 200K at 128 — visually identical from normal viewing distance */}
      <mesh
        ref={earthRef}
        material={earthMaterial}
        rotation={[0, 0, THREE.MathUtils.degToRad(23.5)]}
      >
        <sphereGeometry args={[5, 64, 64]} />
        <mesh ref={cloudsRef}>
          <sphereGeometry args={[5.06, 64, 64]} />
          <meshPhongMaterial
            transparent
            opacity={0.65}
            depthWrite={false}
            blending={THREE.NormalBlending}
          />
        </mesh>
      </mesh>
      <mesh material={atmosphereMaterial}>
        <sphereGeometry args={[5.5, 48, 48]} />
      </mesh>
    </group>
  );
}

// ─── CAMERA MANAGER ───
function CameraManager({ onShowUI, onEntryComplete, onSetEntryCallback }) {
  const { camera, size } = useThree();
  const earthPos = useRef(new THREE.Vector3(0, 0, 0)).current;
  const scale = fitCameraScale(size.width / Math.max(size.height, 1));
  const orbitState = useRef({ angle: 0, elevation: 0.1, radius: 25 * scale });

  useEffect(() => {
    const frame = fitCameraScale(size.width / Math.max(size.height, 1));
    orbitState.current = { angle: 0, elevation: 0.1, radius: 25 * frame };
    camera.position.set(0, 0, 50 * frame);
    camera.lookAt(earthPos);

    const masterTimeline = gsap.timeline({ paused: true });

    masterTimeline.to(
      camera.position,
      {
        z: 12 * frame,
        x: 3 * frame,
        y: 1 * frame,
        duration: 4,
        ease: "power2.inOut",
        onUpdate: () => camera.lookAt(earthPos),
      },
      1,
    );

    masterTimeline.to(
      orbitState.current,
      {
        angle: Math.PI * 0.15,
        radius: 11 * frame,
        duration: 4.5,
        ease: "power1.inOut",
        onUpdate: () => {
          camera.position.x = Math.cos(orbitState.current.angle) * orbitState.current.radius;
          camera.position.y = orbitState.current.elevation * orbitState.current.radius;
          camera.position.z = Math.sin(orbitState.current.angle) * orbitState.current.radius;
          camera.lookAt(earthPos);
        },
      },
      4.5,
    );

    masterTimeline.call(() => onShowUI(), null, 6);
    masterTimeline.play();

    return () => masterTimeline.kill();
  }, [camera, earthPos, onShowUI, size.height, size.width]);

  useEffect(() => {
    if (onSetEntryCallback) {
      onSetEntryCallback((callback) => {
        const frame = fitCameraScale(size.width / Math.max(size.height, 1));
        const entryTimeline = gsap.timeline({
          onComplete: callback || onEntryComplete,
        });

        entryTimeline.to(camera.position, {
          z: 5.1 * frame,
          x: 0,
          y: 0,
          duration: 2,
          ease: "power4.in",
          onUpdate: () => {
            camera.lookAt(earthPos);
          },
        });
        return () => entryTimeline.kill();
      });
    }
  }, [camera, onEntryComplete, onSetEntryCallback, size.height, size.width]);

  return null;
}

// ─── UI Y COMPONENTE PRINCIPAL ───
export default function IntroScene({ onComplete }) {
  const [uiVisible, setUiVisible] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [showButton, setShowButton] = useState(false);
  const [flash, setFlash] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isEntering, setIsEntering] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  const fullText = "Bienvenido a Logic Code Spot";
  const markReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      try { sessionStorage.setItem("lcs_intro_seen", "true"); } catch { /* */ }
      onComplete();
    }
  }, [onComplete]);

  useEffect(() => {
    if (!uiVisible) return;
    let i = 0;
    const timer = setInterval(() => {
      setTypedText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) {
        clearInterval(timer);
        setTimeout(() => setShowButton(true), 200);
      }
    }, 45);
    return () => clearInterval(timer);
  }, [uiVisible]);

  useEffect(() => {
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
  }, [ready, loaded]);

  useEffect(() => {
    if (progress === 100) {
      const t = setTimeout(() => setLoaded(true), 180);
      return () => clearTimeout(t);
    }
  }, [progress]);

  const executeEntryRef = useRef(null);

  const handleEnter = () => {
    if (isEntering) return;
    setIsEntering(true);
    setUiVisible(false);
    if (executeEntryRef.current) {
      executeEntryRef.current(() => {
        setFlash(true);
        setTimeout(() => onComplete(), 600);
      });
    } else {
      setFlash(true);
      setTimeout(() => onComplete(), 600);
    }
  };

  const dprCap = Math.min(typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1, 1.75);

  return (
    <div
        style={{
          position: "fixed",
          inset: 0,
          background: "#060e1e",
          zIndex: 9999,
        }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at center, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.85) 100%)",
          zIndex: 100,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backdropFilter: "blur(3px)",
          opacity: loaded ? 0 : 1,
          pointerEvents: loaded ? "none" : "auto",
          transition: "opacity 0.8s ease-in-out",
        }}
      >
        <img src="/LCS.png" style={{ width: 120, opacity: 0.9, objectFit: 'contain' }} alt="LCS" />
        <div
          style={{
            marginTop: "2rem",
            width: "200px",
            height: "2px",
            background: "rgba(255,255,255,0.1)",
            borderRadius: "1px",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progress}%`,
              background: "#22c55e",
              transition: "width 0.1s linear",
            }}
          />
        </div>
        <p
          style={{
            color: "rgba(255,255,255,0.6)",
            fontSize: "12px",
            marginTop: "1rem",
            fontFamily: "monospace",
          }}
        >
          Iniciando experiencia... {Math.floor(progress)}%
        </p>
      </div>

      <Canvas
        camera={{ position: [0, 0, 50], fov: 45 }}
        frameloop={tabHidden ? "never" : "always"}
        gl={{
          antialias: false,
          powerPreference: "high-performance",
          alpha: false,
        }}
        dpr={[1, dprCap]}
      >
        <ambientLight intensity={0.65} color="#f0fff4" />
        <directionalLight
          position={[-1.0, 0.5, 1.0]}
          intensity={2.6}
          color="#ffffff"
        />
        <directionalLight
          position={[0.5, -0.5, -1]}
          intensity={0.5}
          color="#22c55e"
        />
        <StarsBackground />
        <SolarSystem />
        <Comets />

        <Earth onTexturesLoaded={markReady} />
        {loaded && (
          <CameraManager
            onShowUI={() => setUiVisible(true)}
            onEntryComplete={() => {}}
            onSetEntryCallback={(cb) => {
              executeEntryRef.current = cb;
            }}
          />
        )}
      </Canvas>

      <div className={`intro-ui ${uiVisible ? "intro-ui--visible" : ""}`}>
        <div className="intro-logo">
          <img
            src="/LCS.png"
            alt="Logic Code Spot"
            className="intro-logo__img"
          />
        </div>
        <p className="intro-typing">
          {typedText}
          <span className="intro-cursor">|</span>
        </p>
        <p
          className={`intro-subtitle ${typedText.length >= fullText.length ? "visible" : ""}`}
        >
          Software Solutions · Santo Domingo, RD
        </p>
        <button
          className={`intro-cta ${showButton ? "intro-cta--visible" : ""}`}
          onClick={handleEnter}
        >
          <span className="intro-cta__text">Acceder al Sistema</span>
          <span className="intro-cta__arrow">→</span>
        </button>
        <button className="intro-skip" onClick={handleEnter}>
          Saltar intro ↓
        </button>
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#060e1e",
          opacity: flash ? 1 : 0,
          transition: "opacity 0.8s ease",
          pointerEvents: "none",
          zIndex: 1000,
        }}
      />
    </div>
  );
}
