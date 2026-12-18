import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createLogoStyleEarthTexture(): THREE.CanvasTexture {
  const texCanvas = document.createElement('canvas');
  texCanvas.width = 1024;
  texCanvas.height = 512;
  const ctx = texCanvas.getContext('2d');

  if (ctx) {
    // Rich deep royal-cobalt blue ocean matching the exact J.O.U logo blue
    const oceanGrad = ctx.createLinearGradient(0, 0, 0, 512);
    oceanGrad.addColorStop(0, '#003B82');
    oceanGrad.addColorStop(0.5, '#0752AA');
    oceanGrad.addColorStop(1, '#003270');
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, 1024, 512);

    // Subtle crisp latitude & longitude grid lines
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.16)';
    ctx.lineWidth = 1.25;
    for (let y = 64; y < 512; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();
    }
    for (let x = 0; x < 1024; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    }

    const drawOrganicContinent = (points: [number, number][]) => {
      ctx.save();
      ctx.beginPath();
      const last = points[points.length - 1];
      const first = points[0];
      ctx.moveTo((last[0] + first[0]) / 2, (last[1] + first[1]) / 2);
      for (let i = 0; i < points.length; i++) {
        const curr = points[i];
        const next = points[(i + 1) % points.length];
        const midX = (curr[0] + next[0]) / 2;
        const midY = (curr[1] + next[1]) / 2;
        ctx.quadraticCurveTo(curr[0], curr[1], midX, midY);
      }
      ctx.closePath();

      // Rich saturated emerald-leaf green matching the exact J.O.U logo green
      const landGrad = ctx.createLinearGradient(0, 60, 0, 440);
      landGrad.addColorStop(0, '#55C238');
      landGrad.addColorStop(0.55, '#41A328');
      landGrad.addColorStop(1, '#2D7D1C');

      ctx.shadowColor = 'rgba(0, 20, 60, 0.35)';
      ctx.shadowBlur = 6;
      ctx.fillStyle = landGrad;
      ctx.fill();

      ctx.strokeStyle = 'rgba(130, 224, 98, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    };

    // North America (multi-point natural coastline)
    drawOrganicContinent([
      [92, 92],
      [152, 72],
      [218, 68],
      [272, 92],
      [298, 128],
      [278, 162],
      [246, 178],
      [226, 204],
      [208, 228],
      [182, 220],
      [164, 194],
      [142, 168],
      [104, 134],
    ]);

    // South America
    drawOrganicContinent([
      [234, 244],
      [276, 248],
      [318, 274],
      [338, 314],
      [322, 358],
      [298, 404],
      [276, 434],
      [256, 410],
      [246, 354],
      [232, 294],
    ]);

    // Europe
    drawOrganicContinent([
      [448, 114],
      [482, 86],
      [536, 78],
      [576, 102],
      [564, 136],
      [524, 152],
      [492, 160],
      [456, 146],
    ]);

    // Africa
    drawOrganicContinent([
      [458, 176],
      [512, 168],
      [564, 182],
      [598, 214],
      [622, 250],
      [596, 304],
      [574, 354],
      [540, 386],
      [508, 358],
      [492, 304],
      [464, 262],
      [444, 218],
    ]);

    // Asia
    drawOrganicContinent([
      [576, 86],
      [656, 72],
      [756, 82],
      [836, 112],
      [868, 156],
      [832, 204],
      [788, 242],
      [736, 256],
      [688, 246],
      [642, 224],
      [604, 198],
      [578, 146],
    ]);

    // Australia
    drawOrganicContinent([
      [754, 318],
      [804, 306],
      [852, 322],
      [872, 360],
      [842, 392],
      [794, 396],
      [756, 366],
    ]);

    // Greenland & Islands
    drawOrganicContinent([
      [318, 46],
      [372, 38],
      [394, 68],
      [362, 92],
      [324, 80],
    ]);
    drawOrganicContinent([
      [608, 324],
      [628, 316],
      [632, 352],
      [612, 364],
    ]);
  }

  const texture = new THREE.CanvasTexture(texCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function EarthGlobe() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const mount = mountRef.current;
    if (!wrapper || !mount) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = wrapper.clientWidth || 440;
    const height = wrapper.clientHeight || 440;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.setSize(width, height);
    renderer.domElement.className =
      'w-full h-full block cursor-grab active:cursor-grabbing';
    renderer.domElement.setAttribute(
      'aria-label',
      'Animated J.O.U Technologies globe matching the company emblem colors'
    );
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.z = 3.35;

    const earthTexture = createLogoStyleEarthTexture();
    earthTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const earthGroup = new THREE.Group();
    earthGroup.rotation.x = 0.18;
    earthGroup.rotation.y = -0.3;
    scene.add(earthGroup);

    // Satin matte-gloss finish so colors match the rich logo without whiteout glare
    const globeGeo = new THREE.SphereGeometry(1, 56, 56);
    const globeMat = new THREE.MeshStandardMaterial({
      map: earthTexture,
      roughness: 0.78,
      metalness: 0.04,
    });
    const globe = new THREE.Mesh(globeGeo, globeMat);
    earthGroup.add(globe);

    // Crisp cobalt-blue outer edge rim
    const atmosGeo = new THREE.SphereGeometry(1.038, 40, 40);
    const atmosMat = new THREE.MeshBasicMaterial({
      color: 0x1d70d1,
      transparent: true,
      opacity: 0.2,
      side: THREE.BackSide,
    });
    earthGroup.add(new THREE.Mesh(atmosGeo, atmosMat));

    // Multiple sleek thin orbital rings with glowing satellite nodes
    const orbitRecords: {
      ring: THREE.Mesh;
      ringGeo: THREE.BufferGeometry;
      ringMat: THREE.Material;
      speed: number;
    }[] = [];

    const satGeo = new THREE.SphereGeometry(0.024, 12, 12);
    const satMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });
    const satHaloGeo = new THREE.SphereGeometry(0.046, 12, 12);
    const satHaloMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.55,
    });

    const addOrbitRing = (
      radius: number,
      tiltX: number,
      tiltY: number,
      tiltZ: number,
      color: number,
      opacity: number,
      speed: number,
      satAngles: number[]
    ) => {
      const ringGeo = new THREE.TorusGeometry(radius, 0.005, 12, 160);
      const ringMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.set(tiltX, tiltY, tiltZ);

      satAngles.forEach((angle) => {
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        const sat = new THREE.Mesh(satGeo, satMat);
        sat.position.set(x, y, 0);
        ring.add(sat);

        const satHalo = new THREE.Mesh(satHaloGeo, satHaloMat);
        satHalo.position.set(x, y, 0);
        ring.add(satHalo);
      });

      scene.add(ring);
      orbitRecords.push({ ring, ringGeo, ringMat, speed });
    };

    addOrbitRing(1.22, 1.15, 0.25, 0.35, 0x38bdf8, 0.72, 0.28, [0.4, 3.55]);
    addOrbitRing(1.31, 1.88, -0.35, -0.45, 0x7dd3fc, 0.58, -0.22, [1.4, 4.55]);
    addOrbitRing(1.16, 0.58, 0.45, 0.92, 0x55c238, 0.62, 0.2, [2.2, 5.2]);
    addOrbitRing(1.39, 1.48, -0.52, 0.18, 0x38bdf8, 0.42, -0.16, [0.9]);
    addOrbitRing(1.26, 2.24, 0.3, -0.68, 0x55c238, 0.44, 0.18, [2.8]);

    // Global network hub nodes on surface
    const hubCoords: [number, number][] = [
      [6.5, 3.4],
      [51.5, -0.1],
      [43.7, -79.4],
      [1.35, 103.8],
      [40.7, -74.0],
      [25.2, 55.3],
    ];
    const nodeGeo = new THREE.SphereGeometry(0.022, 14, 14);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const haloGeo = new THREE.SphereGeometry(0.044, 14, 14);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x55c238,
      transparent: true,
      opacity: 0.6,
    });

    hubCoords.forEach(([lat, lon]) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      const r = 1.016;
      const x = -(r * Math.sin(phi) * Math.cos(theta));
      const z = r * Math.sin(phi) * Math.sin(theta);
      const y = r * Math.cos(phi);

      const dot = new THREE.Mesh(nodeGeo, nodeMat);
      dot.position.set(x, y, z);
      earthGroup.add(dot);

      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.set(x, y, z);
      earthGroup.add(halo);
    });

    // Balanced lighting without overexposure so deep logo colors stay true
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.78);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.62);
    dirLight.position.set(4, 3, 5);
    scene.add(dirLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.35);
    rimLight.position.set(-4, -2, -3);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      renderer.domElement.setPointerCapture(e.pointerId);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      velY = dx * 0.008;
      velX = dy * 0.006;
      earthGroup.rotation.y += velY;
      earthGroup.rotation.x = THREE.MathUtils.clamp(
        earthGroup.rotation.x + velX,
        -0.65,
        0.85
      );
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('pointercancel', handlePointerUp);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    };

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);

      if (!isDragging) {
        if (!prefersReducedMotion) {
          earthGroup.rotation.y += delta * 0.3;
          orbitRecords.forEach((item) => {
            item.ring.rotation.z += delta * item.speed;
          });
        }
        if (Math.abs(velY) > 0.0001 || Math.abs(velX) > 0.0001) {
          earthGroup.rotation.y += velY;
          earthGroup.rotation.x = THREE.MathUtils.clamp(
            earthGroup.rotation.x + velX,
            -0.65,
            0.85
          );
          velX *= 0.9;
          velY *= 0.9;
        }
      }

      renderer.render(scene, camera);

      if (prefersReducedMotion && !isDragging) {
        return;
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    const handleResize = () => {
      if (!wrapper || disposed) return;
      const w = wrapper.clientWidth || 440;
      const h = wrapper.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointercancel', handlePointerUp);

      globeGeo.dispose();
      globeMat.dispose();
      atmosGeo.dispose();
      atmosMat.dispose();
      satGeo.dispose();
      satMat.dispose();
      satHaloGeo.dispose();
      satHaloMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      orbitRecords.forEach((item) => {
        item.ringGeo.dispose();
        item.ringMat.dispose();
      });
      earthTexture.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      id="earth-wrapper"
      ref={wrapperRef}
      className="relative w-full max-w-[440px] aspect-square flex items-center justify-center"
    >
      <div
        className="absolute inset-8 rounded-full bg-[#0752AA]/25 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-14 rounded-full bg-[#41A328]/15 blur-2xl pointer-events-none"
        aria-hidden="true"
      />
      {webglFailed ? (
        <svg
          viewBox="0 0 320 320"
          className="relative z-10 w-full h-full p-6"
          role="img"
          aria-label="J.O.U Technologies animated globe emblem"
        >
          <defs>
            <radialGradient id="logo-globe-ocean" cx="38%" cy="34%" r="65%">
              <stop offset="0%" stopColor="#0D63C7" />
              <stop offset="60%" stopColor="#0752AA" />
              <stop offset="100%" stopColor="#003270" />
            </radialGradient>
            <clipPath id="globe-clip">
              <circle cx="160" cy="160" r="96" />
            </clipPath>
          </defs>
          <circle
            cx="160"
            cy="160"
            r="96"
            fill="url(#logo-globe-ocean)"
            stroke="#38BDF8"
            strokeOpacity="0.65"
            strokeWidth="2"
          />
          <g clipPath="url(#globe-clip)" fill="#41A328">
            <path d="M98,108 Q132,96 150,126 T132,174 Q102,164 98,108 Z" />
            <path d="M138,184 Q168,188 172,226 T144,248 Q128,220 138,184 Z" />
            <path d="M180,104 Q226,108 242,144 T206,186 Q178,164 180,104 Z" />
            <path d="M196,196 Q230,200 236,226 T204,242 Q188,222 196,196 Z" />
          </g>
          <ellipse
            cx="160"
            cy="160"
            rx="132"
            ry="42"
            transform="rotate(-24 160 160)"
            fill="none"
            stroke="#38BDF8"
            strokeOpacity="0.75"
            strokeWidth="1.5"
          />
          <ellipse
            cx="160"
            cy="160"
            rx="138"
            ry="48"
            transform="rotate(28 160 160)"
            fill="none"
            stroke="#7DD3FC"
            strokeOpacity="0.6"
            strokeWidth="1.5"
          />
          <ellipse
            cx="160"
            cy="160"
            rx="124"
            ry="36"
            transform="rotate(55 160 160)"
            fill="none"
            stroke="#55C238"
            strokeOpacity="0.65"
            strokeWidth="1.5"
          />
          <ellipse
            cx="160"
            cy="160"
            rx="144"
            ry="52"
            transform="rotate(-52 160 160)"
            fill="none"
            stroke="#38BDF8"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <circle cx="115" cy="130" r="4" fill="#FFFFFF" />
          <circle cx="195" cy="116" r="4" fill="#55C238" />
          <circle cx="215" cy="176" r="4" fill="#FFFFFF" />
          <circle cx="144" cy="198" r="4" fill="#38BDF8" />
        </svg>
      ) : (
        <div ref={mountRef} className="relative z-10 w-full h-full" />
      )}
    </div>
  );
}
