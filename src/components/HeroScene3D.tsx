import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface HeroScene3DProps {
  className?: string;
}

// Pre-allocated math helpers outside the render loop (zero GC allocations per frame)
const _tempObj = new THREE.Object3D();
const _tempColor = new THREE.Color();

/**
 * Real WebGL Three.js 3D hero environment.
 * Features:
 * - Procedural multi-part crystalline core & beveled orbital gimbal rings
 * - Perspective horizon wireframe grid for authentic spatial depth
 * - Instanced floating octahedron/prism nodes & dynamic 3D particle starfield
 * - Warm/cool 3-point lighting with RoomEnvironment PBR reflections
 * - Smooth mouse-responsive movement on desktop & touch-responsive interaction on mobile
 * - Automatic low-end / Android quality scaling (DPR, particle count, grid density)
 * - Automatic pause when tab is hidden (`visibilitychange`) to save battery
 * - Respects `prefers-reduced-motion` and provides CSS fallback if WebGL is unavailable
 */
export const HeroScene3D: React.FC<HeroScene3DProps> = ({ className = '' }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isNarrow = window.innerWidth < 768;
    const cpuCores = navigator.hardwareConcurrency || 4;
    const devMem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 4;
    const isLowEnd = isNarrow || cpuCores <= 4 || devMem <= 4;

    // Detect WebGL & software renderer (never by user agent)
    let isSoftwareGl = false;
    try {
      const probeCanvas = document.createElement('canvas');
      const gl = probeCanvas.getContext('webgl2');
      if (!gl) {
        const gl1 = probeCanvas.getContext('webgl');
        if (!gl1) {
          setWebglUnavailable(true);
          return;
        }
        isSoftwareGl = true;
        gl1.getExtension('WEBGL_lose_context')?.loseContext();
      } else {
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) ?? '');
        isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      }
    } catch {
      setWebglUnavailable(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl && !isLowEnd,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, isLowEnd ? 1.25 : 2)
    );
    renderer.setClearColor(0x000000, 0);

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x06070d, 0.055);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
    const baseCamZ = isNarrow ? 7.8 : 6.8;
    const baseCamY = 0.45;
    camera.position.set(0, baseCamY, baseCamZ);

    // Procedural Studio Environment Map for crisp PBR reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Dynamic 3-point futuristic lighting rig
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x1e1b4b, 0.8);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0x60a5fa, 2.5);
    keyLight.position.set(5, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa855f7, 2.2);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    const pulseLight = new THREE.PointLight(0x38bdf8, 2.0, 16);
    pulseLight.position.set(2.2, 1.2, 3.0);
    scene.add(pulseLight);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // Subtle futuristic perspective horizon grid floor
    const gridHelper = new THREE.GridHelper(
      26,
      isLowEnd ? 18 : 28,
      0x2563eb,
      0x1e293b
    );
    gridHelper.position.y = -2.45;
    if (Array.isArray(gridHelper.material)) {
      gridHelper.material.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.28;
        trackMat(m);
      });
    } else {
      gridHelper.material.transparent = true;
      gridHelper.material.opacity = 0.28;
      trackMat(gridHelper.material);
    }
    trackGeo(gridHelper.geometry);
    scene.add(gridHelper);

    // Hero Sculpture Assembly positioned to frame the hero copy on wide viewports
    const sculpture = new THREE.Group();
    sculpture.position.x = isNarrow ? 0 : 1.75;
    sculpture.position.y = isNarrow ? 0.2 : 0.1;
    scene.add(sculpture);

    // 1. Primary Faceted Metallic Core
    const coreGeo = trackGeo(new THREE.IcosahedronGeometry(0.92, 0));
    const coreMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x0f172a,
        metalness: 0.82,
        roughness: 0.16,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        emissive: 0x1d4ed8,
        emissiveIntensity: 0.34,
      })
    );
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculpture.add(coreMesh);

    // 2. Geodesic Edge Lattice
    const latticeGeo = trackGeo(new THREE.IcosahedronGeometry(1.16, 1));
    const latticeEdges = trackGeo(new THREE.EdgesGeometry(latticeGeo, 10));
    const latticeMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0x60a5fa,
        transparent: true,
        opacity: 0.38,
      })
    );
    const latticeLines = new THREE.LineSegments(latticeEdges, latticeMat);
    sculpture.add(latticeLines);

    // 3. Precision Titanium Gimbal Ring + Glowing Brackets
    const innerRingGroup = new THREE.Group();
    const innerRingGeo = trackGeo(new THREE.TorusGeometry(1.56, 0.045, 16, 68));
    const titaniumMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x475569,
        metalness: 0.92,
        roughness: 0.22,
      })
    );
    innerRingGroup.add(new THREE.Mesh(innerRingGeo, titaniumMat));

    const lugGeo = trackGeo(new THREE.BoxGeometry(0.15, 0.15, 0.22));
    const glowBlueMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        metalness: 0.3,
        roughness: 0.32,
        emissive: 0x2563eb,
        emissiveIntensity: 1.0,
      })
    );
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const lug = new THREE.Mesh(lugGeo, glowBlueMat);
      lug.position.set(Math.cos(a) * 1.56, Math.sin(a) * 1.56, 0);
      lug.rotation.z = a;
      innerRingGroup.add(lug);
    }
    sculpture.add(innerRingGroup);

    // 4. Outer Violet Orbital Ring
    const outerRingGroup = new THREE.Group();
    outerRingGroup.rotation.x = Math.PI * 0.38;
    outerRingGroup.rotation.y = Math.PI * 0.16;
    const outerRingGeo = trackGeo(new THREE.TorusGeometry(2.04, 0.026, 14, 84));
    const purpleMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x8b5cf6,
        metalness: 0.72,
        roughness: 0.26,
        emissive: 0x6d28d9,
        emissiveIntensity: 0.62,
      })
    );
    outerRingGroup.add(new THREE.Mesh(outerRingGeo, purpleMat));
    sculpture.add(outerRingGroup);

    // 5. Floating Arc Frame Segments
    const arcGeo = trackGeo(new THREE.TorusGeometry(2.36, 0.016, 10, 24, Math.PI * 0.34));
    const arcMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x60a5fa,
        metalness: 0.85,
        roughness: 0.2,
        emissive: 0x1e40af,
        emissiveIntensity: 0.4,
      })
    );
    const arcGroup = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const arc = new THREE.Mesh(arcGeo, arcMat);
      arc.rotation.z = i * (Math.PI / 2) + 0.25;
      arcGroup.add(arc);
    }
    arcGroup.rotation.x = -0.35;
    arcGroup.rotation.y = 0.22;
    sculpture.add(arcGroup);

    // 6. Floating Peripheral Geometric Accents (octahedrons & prisms across depth)
    const accentGeo = trackGeo(new THREE.OctahedronGeometry(0.18, 0));
    const accentMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x93c5fd,
        metalness: 0.75,
        roughness: 0.22,
        emissive: 0x3b82f6,
        emissiveIntensity: 0.35,
      })
    );
    const floaters = [
      { pos: [-4.1, 1.5, -2.5], scale: 1.05, speed: 0.6 },
      { pos: [-2.8, -1.2, -1.6], scale: 0.7, speed: 0.85 },
      { pos: [4.6, 1.7, -3.2], scale: 1.15, speed: 0.5 },
      { pos: [3.8, -1.5, -1.8], scale: 0.65, speed: 0.9 },
    ];
    const floaterMeshes = floaters.map((f) => {
      const m = new THREE.Mesh(accentGeo, accentMat);
      m.position.set(f.pos[0], f.pos[1], f.pos[2]);
      m.scale.setScalar(f.scale);
      scene.add(m);
      return { mesh: m, baseY: f.pos[1], speed: f.speed };
    });

    // 7. Instanced Orbiting Satellite Nodes (single GPU draw call)
    const nodeCount = isLowEnd ? 16 : 28;
    const nodeGeo = trackGeo(new THREE.OctahedronGeometry(0.055, 0));
    const nodeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.6,
        roughness: 0.25,
        emissive: 0x3b82f6,
        emissiveIntensity: 0.5,
      })
    );
    const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const nodeRadii: number[] = [];
    const nodeAngles: number[] = [];
    const nodeHeights: number[] = [];
    const nodeSpeeds: number[] = [];
    for (let i = 0; i < nodeCount; i++) {
      const r = 1.72 + (i % 4) * 0.28 + ((i * 7) % 5) * 0.04;
      const a = (i / nodeCount) * Math.PI * 2;
      const y = Math.sin(i * 1.7) * 0.95;
      nodeRadii.push(r);
      nodeAngles.push(a);
      nodeHeights.push(y);
      nodeSpeeds.push(0.16 + (i % 3) * 0.08);
      _tempObj.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      const s = 0.72 + (i % 4) * 0.14;
      _tempObj.scale.setScalar(s);
      _tempObj.updateMatrix();
      instancedNodes.setMatrixAt(i, _tempObj.matrix);
      _tempColor.setHex(i % 2 === 0 ? 0x60a5fa : 0xa855f7);
      instancedNodes.setColorAt(i, _tempColor);
    }
    instancedNodes.instanceMatrix.needsUpdate = true;
    if (instancedNodes.instanceColor) instancedNodes.instanceColor.needsUpdate = true;
    instancedNodes.computeBoundingSphere();
    sculpture.add(instancedNodes);

    // 8. Animated 3D Depth Particle Starfield
    const particleCount = isLowEnd ? 85 : 220;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 18;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2.0;
      _tempColor.setHex(i % 3 === 0 ? 0xa855f7 : i % 3 === 1 ? 0x3b82f6 : 0x38bdf8);
      pColors[i * 3] = _tempColor.r;
      pColors[i * 3 + 1] = _tempColor.g;
      pColors[i * 3 + 2] = _tempColor.b;
    }
    const particleGeo = trackGeo(new THREE.BufferGeometry());
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
    const particleMat = trackMat(
      new THREE.PointsMaterial({
        size: isLowEnd ? 0.055 : 0.045,
        vertexColors: true,
        transparent: true,
        opacity: 0.78,
        depthWrite: false,
      })
    );
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Desktop mouse & mobile touch responsive targets
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerTarget.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerTarget.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const t = e.touches[0];
      const nx = (t.clientX / window.innerWidth) * 2 - 1;
      const ny = (t.clientY / window.innerHeight) * 2 - 1;
      pointerTarget.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerTarget.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      const narrow = w < 768;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      sculpture.position.x = narrow ? 0 : 1.75;
      renderer.setSize(w, h);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('resize', handleResize);

    let disposed = false;
    let paused = document.hidden;
    let frameId = 0;
    const clock = new THREE.Clock();

    const updateScene = (elapsed: number, delta: number) => {
      pointerCurrent.x = THREE.MathUtils.damp(pointerCurrent.x, pointerTarget.x, 3.8, delta);
      pointerCurrent.y = THREE.MathUtils.damp(pointerCurrent.y, pointerTarget.y, 3.8, delta);

      // Smooth subtle camera parallax & orbital drift
      camera.position.x = pointerCurrent.x * 0.55 + Math.sin(elapsed * 0.18) * 0.18;
      camera.position.y = baseCamY - pointerCurrent.y * 0.3 + Math.cos(elapsed * 0.14) * 0.08;
      camera.lookAt(isNarrow ? 0 : 0.45, 0, 0);

      // Subtle dynamic lighting motion
      pulseLight.position.x = Math.sin(elapsed * 0.55) * 3.2 + 1.2;
      pulseLight.position.y = Math.cos(elapsed * 0.45) * 1.4;

      // Grid drift for gentle forward depth
      gridHelper.position.z = (elapsed * 0.25) % 1;

      // Core sculpture kinematics
      sculpture.rotation.y = elapsed * 0.14 + pointerCurrent.x * 0.4;
      sculpture.rotation.x = Math.sin(elapsed * 0.22) * 0.08 + pointerCurrent.y * 0.25;
      coreMesh.rotation.x = elapsed * 0.28;
      coreMesh.rotation.y = elapsed * 0.36;
      latticeLines.rotation.y = -elapsed * 0.18;
      latticeLines.rotation.z = elapsed * 0.11;
      innerRingGroup.rotation.z = elapsed * 0.22;
      innerRingGroup.rotation.x = 0.52 + Math.sin(elapsed * 0.38) * 0.12;
      outerRingGroup.rotation.z = -elapsed * 0.16;
      arcGroup.rotation.z = elapsed * 0.11;

      // Peripheral geometric floaters
      floaterMeshes.forEach((f, idx) => {
        f.mesh.position.y = f.baseY + Math.sin(elapsed * f.speed + idx * 1.3) * 0.28;
        f.mesh.rotation.x = elapsed * f.speed * 0.5;
        f.mesh.rotation.y = elapsed * f.speed * 0.7;
      });

      particles.rotation.y = -elapsed * 0.025 + pointerCurrent.x * 0.08;
      particles.rotation.x = pointerCurrent.y * 0.04;

      for (let i = 0; i < nodeCount; i++) {
        const a = nodeAngles[i] + elapsed * nodeSpeeds[i];
        const r = nodeRadii[i];
        const y = nodeHeights[i] + Math.sin(elapsed * 0.8 + i) * 0.15;
        _tempObj.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
        _tempObj.rotation.set(elapsed + i, elapsed * 0.7, 0);
        const s = 0.72 + (i % 4) * 0.14;
        _tempObj.scale.setScalar(s);
        _tempObj.updateMatrix();
        instancedNodes.setMatrixAt(i, _tempObj.matrix);
      }
      instancedNodes.instanceMatrix.needsUpdate = true;
    };

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed || paused) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 90);
      }
    };

    const tick = () => {
      if (disposed || paused) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      updateScene(elapsed, delta);
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    const handleVisibilityChange = () => {
      if (prefersReducedMotion) return;
      if (document.hidden) {
        paused = true;
        window.cancelAnimationFrame(frameId);
        window.clearTimeout(frameId);
      } else if (paused) {
        paused = false;
        clock.getDelta();
        tick();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (prefersReducedMotion) {
      updateScene(0.65, 0.016);
      renderer.render(scene, camera);
    } else if (!paused) {
      tick();
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', handleResize);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div
        aria-hidden="true"
        className={`relative flex items-center justify-end pr-8 overflow-hidden ${className}`}
      >
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 opacity-60">
          <div className="absolute inset-0 rounded-full border border-blue-500/30 fallback-orbit" />
          <div className="absolute inset-6 rounded-full border border-purple-500/30" />
          <div className="absolute inset-16 rounded-2xl rotate-45 bg-gradient-to-br from-blue-600/25 via-indigo-900/40 to-purple-600/25 border border-blue-400/30" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`relative w-full h-full ${className}`}
    />
  );
};
