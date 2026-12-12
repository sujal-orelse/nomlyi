import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

// Lightweight fractional-value drifting mist & pre-dawn alpenglow light rays
const FRAGMENT_SHADER = `
  precision mediump float;
  uniform float uTime;
  uniform vec2 uResolution;
  varying vec2 vUv;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.02 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = max(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 st = vec2(uv.x * aspect, uv.y);

    float t = uTime * 0.045;
    float driftA = fbm(st * 1.35 + vec2(t, t * 0.25));
    float driftB = fbm(st * 2.15 - vec2(t * 0.65, -t * 0.18));
    float mistBand = smoothstep(0.05, 0.58, 1.0 - uv.y) * smoothstep(0.95, 0.25, uv.y);

    float mist = mix(driftA, driftB, 0.5) * mistBand;

    // Gentle sunrise ray sweeping diagonally from top-right Dhauladhar ridge
    float rayAngle = dot(uv - vec2(0.88, 0.85), normalize(vec2(-0.65, -0.45)));
    float sunRay = exp(-max(rayAngle, 0.0) * 2.4) * smoothstep(0.15, 0.85, uv.y) * 0.28;

    vec3 indigoMist = vec3(0.168, 0.290, 0.561);  // #2B4A8F twilight veil
    vec3 warmBloom = vec3(1.000, 0.604, 0.420);   // #FF9A6B ember sunrise glow
    vec3 goldGlow  = vec3(1.000, 0.843, 0.627);   // #FFD7A0 alpenglow gold

    vec3 col = mix(indigoMist, warmBloom, smoothstep(0.32, 0.88, uv.x));
    col = mix(col, goldGlow, sunRay);

    float alpha = clamp(mist * 0.28 + sunRay * 0.55, 0.0, 0.34);
    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Lazy-loaded desktop-only Three.js shader mist over the mountain hero ridge.
 * Disposes geometry/material/renderer cleanly and pauses when offscreen or hidden.
 */
export default function HeroMistCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const geometry = new THREE.PlaneGeometry(2, 2);
    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(container.clientWidth, container.clientHeight) },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let rafId = 0;
    let isVisible = true;
    const startTime = performance.now();

    const resize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      uniforms.uResolution.value.set(w, h);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const renderFrame = (now: number) => {
      rafId = window.requestAnimationFrame(renderFrame);
      if (!isVisible || document.hidden || !renderer) return;
      uniforms.uTime.value = (now - startTime) * 0.001;
      renderer.render(scene, camera);
    };

    window.addEventListener('resize', resize, { passive: true });
    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      observer.disconnect();
      geometry.dispose();
      material.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />;
}
