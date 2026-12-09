import { useEffect, useRef } from 'react';
import type { MotionValue } from 'motion/react';
import * as THREE from 'three';

type JarvisSceneProps = {
  progress: MotionValue<number>;
  onReady: () => void;
  onFallback: () => void;
};

/**
 * Interactive Three.js Jarvis AI Core with brushed-silver gyroscopic rings,
 * holographic HUD filaments, and studio rim lighting.
 */
export function JarvisScene({ progress, onReady, onFallback }: JarvisSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollProgress = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch {
      onFallback();
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
    camera.position.set(0, 0.15, 10.6);
    renderer.setClearColor(0x070709, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    // Dark Luxury & Silver studio lighting
    scene.add(new THREE.AmbientLight(0xdbe4f0, 1.1));
    const keyLight = new THREE.PointLight(0xffffff, 58, 16);
    keyLight.position.set(-3.4, 3.2, 4.8);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x93c5fd, 34, 14);
    rimLight.position.set(3.6, -1.6, 3.2);
    scene.add(rimLight);

    const backRim = new THREE.PointLight(0xe2e8f0, 26, 14);
    backRim.position.set(0.5, 2.5, -4.0);
    scene.add(backRim);

    const jarvisGroup = new THREE.Group();
    scene.add(jarvisGroup);

    // Materials
    const titaniumMat = new THREE.MeshStandardMaterial({
      color: 0xd8dee9,
      metalness: 0.92,
      roughness: 0.16,
    });
    const darkChromeMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.88,
      roughness: 0.24,
    });
    const hudLineMat = new THREE.LineBasicMaterial({
      color: 0xe2e8f0,
      transparent: true,
      opacity: 0.65,
    });
    const iceLineMat = new THREE.LineBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.45,
    });

    // 1. Outer Gyroscopic Titanium Rings
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.042, 24, 96),
      titaniumMat,
    );
    outerRing.rotation.x = Math.PI * 0.18;
    jarvisGroup.add(outerRing);

    const midRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.68, 0.032, 20, 84),
      darkChromeMat,
    );
    midRing.rotation.y = Math.PI * 0.28;
    jarvisGroup.add(midRing);

    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.32, 0.024, 18, 72),
      titaniumMat,
    );
    innerRing.rotation.x = -Math.PI * 0.32;
    jarvisGroup.add(innerRing);

    // 2. Segmented HUD Arcs
    const hudArcA = new THREE.Mesh(
      new THREE.RingGeometry(2.24, 2.27, 64, 1, 0, Math.PI * 0.72),
      new THREE.MeshBasicMaterial({
        color: 0xcbd5e1,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.42,
      }),
    );
    jarvisGroup.add(hudArcA);

    const hudArcB = new THREE.Mesh(
      new THREE.RingGeometry(2.36, 2.38, 64, 1, Math.PI, Math.PI * 0.55),
      new THREE.MeshBasicMaterial({
        color: 0x7dd3fc,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.35,
      }),
    );
    jarvisGroup.add(hudArcB);

    // 3. Neural Wireframe Cage + Pulsing Core
    const cageGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.92, 1));
    const cage = new THREE.LineSegments(cageGeo, hudLineMat);
    jarvisGroup.add(cage);

    const innerCageGeo = new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.68, 0));
    const innerCage = new THREE.LineSegments(innerCageGeo, iceLineMat);
    jarvisGroup.add(innerCage);

    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.42,
      metalness: 0.86,
      roughness: 0.14,
    });
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.46, 2), coreMat);
    jarvisGroup.add(core);

    // 4. Orbiting Silver Telemetry Particles
    const particleCount = 96;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 1.6 + Math.random() * 1.35;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xe2e8f0,
      size: 0.032,
      transparent: true,
      opacity: 0.72,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    jarvisGroup.add(particles);

    // 5. Studio Pedestal Halo
    const floorHalo = new THREE.Mesh(
      new THREE.RingGeometry(1.1, 2.35, 64),
      new THREE.MeshBasicMaterial({
        color: 0x94a3b8,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.09,
      }),
    );
    floorHalo.rotation.x = -Math.PI / 2;
    floorHalo.position.y = -2.28;
    jarvisGroup.add(floorHalo);

    onReady();

    let width = 0;
    let height = 0;
    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      const scale = Math.min(1.05, height / 490);
      jarvisGroup.scale.setScalar(scale);
      jarvisGroup.position.x = width < 520 ? 0.1 : 0.05;
    };
    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize);
    resizeObserver?.observe(host);
    resize();

    // Smooth pointer parallax
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let raf = 0;
    let running = false;
    let inView = false;
    let startTime = 0;
    let probeFrames = 0;
    let probeComplete = false;

    const render = (now: number) => {
      if (!running) return;
      if (!startTime) startTime = now;
      probeFrames += 1;
      const elapsed = now - startTime;
      const t = elapsed * 0.001;
      const scroll = scrollProgress.current;

      pointer.x += (pointer.targetX - pointer.x) * 0.055;
      pointer.y += (pointer.targetY - pointer.y) * 0.055;

      // Gyroscopic motion + scroll choreography
      jarvisGroup.rotation.y = 0.2 + scroll * 1.9 + pointer.x * 0.35 + t * 0.08;
      jarvisGroup.rotation.x = 0.08 + Math.sin(scroll * Math.PI) * 0.14 - pointer.y * 0.22;

      outerRing.rotation.z = t * 0.22;
      outerRing.rotation.x = Math.PI * 0.18 + Math.sin(t * 0.4) * 0.12;
      midRing.rotation.x = t * 0.31;
      midRing.rotation.y = Math.PI * 0.28 + t * 0.14;
      innerRing.rotation.y = -t * 0.45;
      innerRing.rotation.z = t * 0.28;

      hudArcA.rotation.z = t * 0.16;
      hudArcB.rotation.z = -t * 0.21;

      cage.rotation.y = -t * 0.25;
      cage.rotation.x = t * 0.15;
      innerCage.rotation.y = t * 0.35;
      particles.rotation.y = t * 0.06;

      // Subtle core pulse
      const pulse = 1 + Math.sin(t * 2.2) * 0.045;
      core.scale.setScalar(pulse);
      coreMat.emissiveIntensity = 0.36 + Math.sin(t * 2.2) * 0.16;

      renderer.render(scene, camera);

      if (!probeComplete && elapsed >= 1000) {
        probeComplete = true;
        if ((probeFrames * 1000) / elapsed < 35) {
          running = false;
          onFallback();
          return;
        }
      }
      raf = requestAnimationFrame(render);
    };

    const start = () => {
      if (running || !inView || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(render);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(
            ([entry]) => {
              inView = entry.isIntersecting;
              if (inView) start();
              else stop();
            },
            { threshold: 0.01 },
          );
    if (observer) observer.observe(host);
    else {
      inView = true;
      start();
    }

    const visibilityChange = () => (document.hidden ? stop() : start());
    const contextLost = (event: Event) => {
      event.preventDefault();
      stop();
      onFallback();
    };

    canvas.addEventListener('webglcontextlost', contextLost, false);
    document.addEventListener('visibilitychange', visibilityChange);
    const unsubscribe = progress.on('change', (value) => {
      scrollProgress.current = value;
    });
    scrollProgress.current = progress.get();

    return () => {
      stop();
      unsubscribe();
      observer?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('webglcontextlost', contextLost);
      document.removeEventListener('visibilitychange', visibilityChange);
      scene.traverse((object) => {
        if (
          object instanceof THREE.Mesh ||
          object instanceof THREE.LineSegments ||
          object instanceof THREE.Points
        ) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, [progress]);

  return <canvas ref={canvasRef} className="hero-webgl__canvas" aria-hidden="true" />;
}
