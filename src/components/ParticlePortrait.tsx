import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { PerfTier } from '../data/projects';

interface ParticlePortraitProps {
  src: string;
  accentRgb: string; // e.g. "253 255 255"
  perfTier: PerfTier;
  pulseKey?: number;
  className?: string;
}

class TouchTexture {
  public size = 64;
  public maxAge = 120;
  public radius = 0.15;
  public trail: Array<{ x: number; y: number; age: number; force: number }> = [];
  public canvas: HTMLCanvasElement;
  public ctx: CanvasRenderingContext2D;
  public texture: THREE.Texture;

  constructor() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = this.size;
    this.canvas.height = this.size;
    const ctx = this.canvas.getContext('2d');
    if (!ctx) throw new Error('2D context unavailable');
    this.ctx = ctx;
    this.ctx.fillStyle = 'black';
    this.ctx.fillRect(0, 0, this.size, this.size);
    this.texture = new THREE.Texture(this.canvas);
    this.texture.needsUpdate = true;
  }

  public addTouch(point: { x: number; y: number }) {
    let force = 0;
    const last = this.trail[this.trail.length - 1];
    if (last) {
      const dx = last.x - point.x;
      const dy = last.y - point.y;
      const dd = dx * dx + dy * dy;
      force = Math.min(dd * 9500, 1);
    } else {
      force = 0.6;
    }
    this.trail.push({ x: point.x, y: point.y, age: 0, force });
  }

  public update() {
    this.ctx.fillStyle = 'black';
    this.ctx.fillRect(0, 0, this.size, this.size);

    for (let i = this.trail.length - 1; i >= 0; i--) {
      const pt = this.trail[i];
      pt.age++;
      if (pt.age > this.maxAge) {
        this.trail.splice(i, 1);
      }
    }

    for (let i = 0; i < this.trail.length; i++) {
      this.drawPoint(this.trail[i]);
    }
    this.texture.needsUpdate = true;
  }

  private drawPoint(pt: { x: number; y: number; age: number; force: number }) {
    const pos = { x: pt.x * this.size, y: (1 - pt.y) * this.size };
    let intensity = 1;
    if (pt.age < this.maxAge * 0.3) {
      intensity = Math.sin((pt.age / (this.maxAge * 0.3)) * (Math.PI / 2));
    } else {
      intensity = 1 - (pt.age - this.maxAge * 0.3) / (this.maxAge * 0.7);
      intensity = intensity * intensity;
    }
    intensity *= pt.force;

    const r = this.size * this.radius * intensity;
    if (r <= 0.1) return;
    const grd = this.ctx.createRadialGradient(pos.x, pos.y, r * 0.2, pos.x, pos.y, r);
    grd.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
    grd.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
    this.ctx.beginPath();
    this.ctx.fillStyle = grd;
    this.ctx.arc(pos.x, pos.y, r, 0, Math.PI * 2);
    this.ctx.fill();
  }

  public dispose() {
    this.texture.dispose();
  }
}

const VERTEX_SHADER = /* glsl */ `
precision highp float;

attribute float pindex;
attribute vec3 position;
attribute vec3 offset;
attribute vec2 uv;
attribute float angle;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

uniform float uTime;
uniform float uRandom;
uniform float uDepth;
uniform float uSize;
uniform vec2 uTextureSize;
uniform sampler2D uTexture;
uniform sampler2D uTouch;

varying vec2 vPUv;
varying vec2 vUv;
varying float vGrey;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

float snoise(vec2 v) {
  const vec4 C = vec4(
    0.211324865405187,
    0.366025403784439,
    -0.577350269189626,
    0.024390243902439
  );
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float random(float n) {
  return fract(sin(n) * 43758.5453123);
}

void main() {
  vUv = uv;
  vec2 puv = offset.xy / uTextureSize;
  vPUv = puv;

  vec4 colA = texture2D(uTexture, puv);
  float grey = colA.r * 0.21 + colA.g * 0.71 + colA.b * 0.07;
  vGrey = grey;

  vec3 displaced = offset;
  displaced.xy += vec2(random(pindex) - 0.5, random(offset.x + pindex) - 0.5) * uRandom;
  float rndz = random(pindex) + snoise(vec2(pindex * 0.1, uTime * 0.12));
  displaced.z += rndz * (random(pindex) * 2.0 * uDepth);

  // Subtle organic breathing on Z + XY
  displaced.z += sin(uTime * 0.9 + pindex * 0.015) * 1.1;

  // Center around origin
  displaced.xy -= uTextureSize * 0.5;

  // Mouse/touch velocity ripple displacement
  float t = texture2D(uTouch, puv).r;
  displaced.z += t * 34.0 * rndz;
  displaced.x += cos(angle) * t * 24.0 * rndz;
  displaced.y += sin(angle) * t * 24.0 * rndz;

  float psize = (snoise(vec2(uTime * 0.5, pindex) * 0.5) + 2.0);
  psize *= max(grey, 0.22);
  psize *= uSize;

  vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
  mvPosition.xyz += position * psize;
  gl_Position = projectionMatrix * mvPosition;
}
`;

const FRAGMENT_SHADER = /* glsl */ `
precision highp float;

uniform sampler2D uTexture;
uniform vec3 uTint;

varying vec2 vPUv;
varying vec2 vUv;
varying float vGrey;

void main() {
  vec4 colA = texture2D(uTexture, vPUv);
  float grey = colA.r * 0.21 + colA.g * 0.71 + colA.b * 0.07;
  // Slightly elevate shadows while keeping bright shirt highlights dotted instead of solid blowout
  float lifted = pow(clamp(grey, 0.0, 1.0), 0.92);
  vec3 tint = uTint * (lifted * 0.94 + 0.03);

  float border = 0.28;
  float radius = 0.46;
  float dist = radius - distance(vUv, vec2(0.5));
  float t = smoothstep(0.0, border, dist);

  float alpha = t * smoothstep(0.05, 0.24, grey) * 0.95;
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(tint, alpha);
}
`;

function parseRgbTriplet(rgb: string): [number, number, number] {
  const parts = rgb.trim().split(/\s+/).map((n) => parseFloat(n) / 255);
  return [parts[0] ?? 1, parts[1] ?? 1, parts[2] ?? 1];
}

export function ParticlePortrait({
  src,
  accentRgb,
  perfTier,
  pulseKey = 0,
  className = '',
}: ParticlePortraitProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const materialRef = useRef<THREE.RawShaderMaterial | null>(null);
  const dustMatRef = useRef<THREE.PointsMaterial | null>(null);
  const pulseRef = useRef<{ size: number; depth: number; random: number }>({
    size: 0.45,
    depth: 55,
    random: 4.5,
  });
  const [fallback, setFallback] = useState(false);

  // Live update tint when theme color changes
  useEffect(() => {
    const [r, g, b] = parseRgbTriplet(accentRgb);
    if (materialRef.current) {
      materialRef.current.uniforms.uTint.value.setRGB(r, g, b);
    }
    if (dustMatRef.current) {
      dustMatRef.current.color.setRGB(r, g, b);
    }
  }, [accentRgb]);

  // Trigger dramatic scatter pulse when user clicks "PULSE 3D MESH"
  useEffect(() => {
    if (pulseKey === 0) return;
    pulseRef.current = { size: 2.35, depth: 82, random: 11 };
  }, [pulseKey]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;

    // WebGL feature detection
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    const dprCap = perfTier === 'high' ? 2 : perfTier === 'medium' ? 1.5 : 1;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 1, 1500);
    camera.position.z = 310;

    const group = new THREE.Group();
    scene.add(group);

    // Subtle 3D star-dust points behind the portrait for true spatial depth
    const dustCount = perfTier === 'high' ? 260 : perfTier === 'medium' ? 120 : 40;
    const dustGeo = new THREE.BufferGeometry();
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 620;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 420;
      dustPos[i * 3 + 2] = -260 + Math.random() * 240;
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const [ir, ig, ib] = parseRgbTriplet(accentRgb);
    const dustMat = new THREE.PointsMaterial({
      color: new THREE.Color(ir, ig, ib),
      size: 1.4,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    dustMatRef.current = dustMat;
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    const touch = new TouchTexture();
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(-10, -10);
    const targetTilt = { x: 0, y: 0 };
    const currentTilt = { x: 0, y: 0 };

    let hitPlane: THREE.Mesh | null = null;
    let particleMesh: THREE.Mesh | null = null;
    let particleGeo: THREE.InstancedBufferGeometry | null = null;
    let texture: THREE.Texture | null = null;
    let baseHeight = 300;
    let texW = 200;
    let texH = 300;

    const handleResize = () => {
      if (disposed || !container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);

      const fovRad = (camera.fov * Math.PI) / 180;
      const visibleHeight = 2 * Math.tan(fovRad / 2) * camera.position.z;
      const visibleWidth = visibleHeight * camera.aspect;

      // Scale portrait to dominate center-right nicely (Axevia framing)
      const isMobile = w < 900;
      const targetH = visibleHeight * (isMobile ? 0.90 : 1.02);
      const scale = targetH / Math.max(1, baseHeight);
      group.scale.set(scale, scale, scale);

      // Position headshot cleanly in center-right so eyes are crisp between glass panel & stats HUD
      group.position.x = isMobile ? visibleWidth * 0.03 : visibleWidth * 0.095;
      group.position.y = isMobile ? -visibleHeight * 0.04 : -visibleHeight * 0.02;
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      targetTilt.y = ((e.clientX / window.innerWidth) - 0.5) * 0.22;
      targetTilt.x = ((e.clientY / window.innerHeight) - 0.5) * 0.14;

      if (hitPlane) {
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObject(hitPlane);
        if (hits.length > 0 && hits[0].uv) {
          touch.addTouch({ x: hits[0].uv.x, y: hits[0].uv.y });
        }
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;
    img.onload = () => {
      if (disposed) return;

      const sampleWidth = perfTier === 'high' ? 240 : perfTier === 'medium' ? 185 : 130;
      const ratio = img.height / img.width;
      const sampleHeight = Math.round(sampleWidth * ratio);
      texW = sampleWidth;
      texH = sampleHeight;
      baseHeight = sampleHeight;

      const off = document.createElement('canvas');
      off.width = sampleWidth;
      off.height = sampleHeight;
      const octx = off.getContext('2d');
      if (!octx) return;
      octx.drawImage(img, 0, 0, sampleWidth, sampleHeight);
      const data = octx.getImageData(0, 0, sampleWidth, sampleHeight).data;

      texture = new THREE.Texture(off);
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.needsUpdate = true;

      const threshold = 22;
      const indices: number[] = [];
      const offsets: number[] = [];
      const angles: number[] = [];

      let kept = 0;
      for (let i = 0; i < sampleWidth * sampleHeight; i++) {
        const x = i % sampleWidth;
        const y = Math.floor(i / sampleWidth);
        const r = data[i * 4];
        const g = data[i * 4 + 1];
        const b = data[i * 4 + 2];
        const grey = r * 0.21 + g * 0.71 + b * 0.07;

        if (grey > threshold) {
          // Slight probabilistic thinning on darkest blazer edge pixels keeps particles airy & crisp
          if (grey < 60 && Math.random() < 0.32) continue;
          indices.push(i);
          offsets.push(x, sampleHeight - y, 0);
          angles.push(Math.random() * Math.PI * 2);
          kept++;
        }
      }

      const geo = new THREE.InstancedBufferGeometry();
      const positions = new THREE.BufferAttribute(new Float32Array(4 * 3), 3);
      positions.setXYZ(0, -0.5, 0.5, 0.0);
      positions.setXYZ(1, 0.5, 0.5, 0.0);
      positions.setXYZ(2, -0.5, -0.5, 0.0);
      positions.setXYZ(3, 0.5, -0.5, 0.0);
      geo.setAttribute('position', positions);

      const uvs = new THREE.BufferAttribute(new Float32Array(4 * 2), 2);
      uvs.setXYZ(0, 0.0, 0.0, 0.0);
      uvs.setXYZ(1, 1.0, 0.0, 0.0);
      uvs.setXYZ(2, 0.0, 1.0, 0.0);
      uvs.setXYZ(3, 1.0, 1.0, 0.0);
      geo.setAttribute('uv', uvs);
      geo.setIndex(new THREE.BufferAttribute(new Uint16Array([0, 2, 1, 2, 3, 1]), 1));

      geo.setAttribute('pindex', new THREE.InstancedBufferAttribute(new Float32Array(indices), 1));
      geo.setAttribute('offset', new THREE.InstancedBufferAttribute(new Float32Array(offsets), 3));
      geo.setAttribute('angle', new THREE.InstancedBufferAttribute(new Float32Array(angles), 1));
      geo.instanceCount = kept;
      particleGeo = geo;

      const [tr, tg, tb] = parseRgbTriplet(accentRgb);
      const mat = new THREE.RawShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uRandom: { value: pulseRef.current.random },
          uDepth: { value: pulseRef.current.depth },
          uSize: { value: pulseRef.current.size },
          uTextureSize: { value: new THREE.Vector2(texW, texH) },
          uTexture: { value: texture },
          uTouch: { value: touch.texture },
          uTint: { value: new THREE.Color(tr, tg, tb) },
        },
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        depthTest: false,
        transparent: true,
      });
      materialRef.current = mat;

      particleMesh = new THREE.Mesh(geo, mat);
      group.add(particleMesh);

      const hitGeo = new THREE.PlaneGeometry(texW, texH, 1, 1);
      const hitMat = new THREE.MeshBasicMaterial({ visible: false });
      hitPlane = new THREE.Mesh(hitGeo, hitMat);
      group.add(hitPlane);

      handleResize();
    };

    img.onerror = () => {
      if (!disposed) setFallback(true);
    };

    const clock = new THREE.Clock();
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Start slightly scattered for signature reveal
    pulseRef.current = prefersReduced
      ? { size: 1.55, depth: 2.0, random: 1.2 }
      : { size: 0.55, depth: 46, random: 4.2 };

    const targetSize = perfTier === 'high' ? 1.32 : perfTier === 'medium' ? 1.62 : 2.0;
    const targetDepth = 4.2;
    const targetRandom = 1.45;

    const animate = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      touch.update();

      // Smoothly converge intro/pulse values
      const ease = 1 - Math.exp(-dt * 2.6);
      pulseRef.current.size += (targetSize - pulseRef.current.size) * ease;
      pulseRef.current.depth += (targetDepth - pulseRef.current.depth) * ease;
      pulseRef.current.random += (targetRandom - pulseRef.current.random) * ease;

      if (materialRef.current) {
        materialRef.current.uniforms.uTime.value = prefersReduced ? 0 : elapsed;
        materialRef.current.uniforms.uSize.value = pulseRef.current.size;
        materialRef.current.uniforms.uDepth.value = pulseRef.current.depth;
        materialRef.current.uniforms.uRandom.value = pulseRef.current.random;
      }

      // Smooth 3D tilt parallax
      currentTilt.x += (targetTilt.x - currentTilt.x) * 0.06;
      currentTilt.y += (targetTilt.y - currentTilt.y) * 0.06;
      group.rotation.y = currentTilt.y;
      group.rotation.x = currentTilt.x;

      dustPoints.rotation.y = elapsed * 0.018 + currentTilt.y * 0.35;
      dustPoints.rotation.x = currentTilt.x * 0.25;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    handleResize();
    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      touch.dispose();
      particleGeo?.dispose();
      materialRef.current?.dispose();
      texture?.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      if (hitPlane) {
        hitPlane.geometry.dispose();
        (hitPlane.material as THREE.Material).dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [src, perfTier]);

  if (fallback) {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <img
          src={src}
          alt="Pranay Ranjan portrait"
          className="h-full w-auto object-contain opacity-90 grayscale contrast-125"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      id="home-portrait"
      aria-label="Interactive 3D WebGL particle portrait of Pranay Ranjan"
      className={`relative w-full h-full ${className}`}
    />
  );
}
