import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { HERO_PILLARS } from '../data/siteData';
import EarthGlobe from './EarthGlobe';

function InlineLogoEarthO() {
  const mountRef = useRef<HTMLSpanElement | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      setFallback(true);
      return;
    }

    const size = 28;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(size, size);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.className = 'block w-full h-full';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 3.05;

    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#0752AA';
      ctx.fillRect(0, 0, 256, 128);
      ctx.fillStyle = '#41A328';
      const patches: [number, number, number, number][] = [
        [36, 38, 36, 26],
        [72, 78, 24, 34],
        [124, 34, 30, 22],
        [136, 64, 30, 38],
        [186, 34, 48, 32],
        [204, 88, 26, 18],
      ];
      patches.forEach(([x, y, rx, ry]) => {
        ctx.beginPath();
        ctx.ellipse(x, y, rx * 0.5, ry * 0.5, 0.2, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;

    const geo = new THREE.SphereGeometry(0.92, 28, 28);
    const mat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.78,
      metalness: 0.04,
    });
    const sphere = new THREE.Mesh(geo, mat);
    sphere.rotation.x = 0.22;
    scene.add(sphere);

    // Multiple sleek thin orbital rings around the inline "O" globe
    const ring1Geo = new THREE.TorusGeometry(1.18, 0.022, 8, 64);
    const ring1Mat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(1.15, 0.3, -0.4);
    scene.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(1.24, 0.02, 8, 64);
    const ring2Mat = new THREE.MeshBasicMaterial({ color: 0x55c238, transparent: true, opacity: 0.8 });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(1.9, -0.4, 0.45);
    scene.add(ring2);

    const ambient = new THREE.AmbientLight(0xffffff, 0.82);
    scene.add(ambient);
    const dir = new THREE.DirectionalLight(0xffffff, 0.65);
    dir.position.set(3, 2, 4);
    scene.add(dir);

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let frameId = 0;
    let disposed = false;
    const animate = () => {
      if (disposed) return;
      if (!prefersReducedMotion) {
        sphere.rotation.y += 0.03;
        ring1.rotation.z += 0.032;
        ring2.rotation.z -= 0.026;
      }
      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        frameId = requestAnimationFrame(animate);
      }
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      geo.dispose();
      mat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      tex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <svg
        viewBox="0 0 28 28"
        className="inline-block w-6 h-6 align-middle mx-0.5"
        aria-hidden="true"
      >
        <circle cx="14" cy="14" r="9.5" fill="#0752AA" />
        <path
          d="M8 11c2-2 5-1 6 1s3 3 5 2c0 3-2 6-5 7-3 0-6-2-7-5 0-2 0-4 1-5z"
          fill="#41A328"
        />
        <ellipse
          cx="14"
          cy="14"
          rx="12.5"
          ry="4"
          transform="rotate(-24 14 14)"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="1.2"
        />
        <ellipse
          cx="14"
          cy="14"
          rx="12.5"
          ry="4"
          transform="rotate(28 14 14)"
          fill="none"
          stroke="#55C238"
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  return (
    <span
      ref={mountRef}
      aria-hidden="true"
      className="inline-flex items-center justify-center w-[26px] h-[26px] align-middle mx-0.5 rounded-full overflow-visible"
    />
  );
}

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#020A18] via-[#061D42] to-[#082B64] text-white py-section-sm md:py-section-lg border-b border-[#13356E]">
      {/* Subtle Digital World Map Dot-Grid Backdrop */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
        viewBox="0 0 1440 620"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id="hero-dot-grid"
            x="0"
            y="0"
            width="18"
            height="18"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.1" fill="#38BDF8" fillOpacity="0.55" />
          </pattern>
        </defs>
        <rect width="1440" height="620" fill="url(#hero-dot-grid)" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="inline-flex items-center gap-1 font-mono text-mono-md text-[#5CE645] tracking-wide">
            <span>J.</span>
            <InlineLogoEarthO />
            <span>.U TECHNOLOGIES INTERNATIONAL LTD.</span>
          </div>

          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-white text-balance">
            Connecting the World Through{' '}
            <span className="text-[#5CE645]">Technology.</span>
          </h1>

          <p className="font-body text-body-lg text-white/90 max-w-prose text-pretty">
            Innovative Technology. Intelligent Solutions. Global Impact.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-gradient-to-r from-[#2D8D25] to-[#5CE645] text-white font-body font-semibold text-label-lg shadow-[0_6px_20px_rgba(92,230,69,0.35)] hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CE645] transition-all duration-state-change whitespace-nowrap"
            >
              <span>Explore Our Services</span>
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded border border-white/40 bg-[#071A3C]/60 text-white font-body font-semibold text-label-lg hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] transition-colors duration-state-change whitespace-nowrap"
            >
              <span>Contact Us</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-sm border-t border-white/15">
            {HERO_PILLARS.map((pillar) => (
              <div
                key={pillar.label}
                className="inline-flex items-center gap-gutter-sm"
              >
                <span
                  className={`w-2.5 h-2.5 rounded-full ${pillar.colorClass}`}
                  aria-hidden="true"
                />
                <span className="font-body text-body-sm text-white/90 whitespace-nowrap">
                  {pillar.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 flex items-center justify-center">
          <EarthGlobe />
        </div>
      </div>
    </section>
  );
}
