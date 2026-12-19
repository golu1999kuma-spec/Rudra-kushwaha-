import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface HeroScene3DProps {
  className?: string;
}

// Pre-allocated math helpers outside the render loop (zero GC churn)
const _tempObj = new THREE.Object3D();
const _tempColor = new THREE.Color();

/**
 * Programmatic Three.js 3D centerpiece for the Home hero.
 * Features a multi-part metallic/crystalline geometric sculpture with
 * precision gimbal rings, instanced orbiting nodes, subtle particle depth,
 * RoomEnvironment PBR reflections, mouse-responsive damping, software-WebGL
 * pacing (`afterDraw`), prefers-reduced-motion compliance, and CSS fallback.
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
    const isMobileViewport = window.innerWidth < 768;

    // Detect WebGL2 availability and software renderer (never by user agent)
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
        antialias: !isSoftwareGl,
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
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, isMobileViewport ? 1.5 : 2)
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
    scene.fog = new THREE.FogExp2(0x06070d, 0.065);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    camera.position.set(0, 0.25, 6.2);

    // Studio reflection environment for crisp metallic and crystalline highlights
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // 3-point lighting rig (cool electric blue key, violet rim, midnight fill)
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x1e1b4b, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0x60a5fa, 2.4);
    keyLight.position.set(4.5, 4.0, 5.0);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa855f7, 2.1);
    rimLight.position.set(-4.5, -2.5, -3.5);
    scene.add(rimLight);

    const accentPoint = new THREE.PointLight(0x38bdf8, 1.8, 12);
    accentPoint.position.set(1.8, -1.6, 2.8);
    scene.add(accentPoint);

    // Disposables registry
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

    // Root parallax sculpture group
    const sculpture = new THREE.Group();
    scene.add(sculpture);

    // 1. Primary Core: Faceted crystalline icosahedron
    const coreGeo = trackGeo(new THREE.IcosahedronGeometry(0.95, 0));
    const coreMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x0f172a,
        metalness: 0.78,
        roughness: 0.16,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        emissive: 0x1d4ed8,
        emissiveIntensity: 0.28,
      })
    );
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculpture.add(coreMesh);

    // 2. Wireframe Energy Lattice tightly enveloping the core
    const latticeGeo = trackGeo(new THREE.IcosahedronGeometry(1.14, 1));
    const latticeEdges = trackGeo(new THREE.EdgesGeometry(latticeGeo, 12));
    const latticeMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0x60a5fa,
        transparent: true,
        opacity: 0.34,
      })
    );
    const latticeLines = new THREE.LineSegments(latticeEdges, latticeMat);
    sculpture.add(latticeLines);

    // 3. Inner Precision Gimbal Ring (brushed dark titanium)
    const innerRingGroup = new THREE.Group();
    const innerRingGeo = trackGeo(new THREE.TorusGeometry(1.52, 0.042, 18, 72));
    const titaniumMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x334155,
        metalness: 0.92,
        roughness: 0.24,
      })
    );
    const innerRingMesh = new THREE.Mesh(innerRingGeo, titaniumMat);
    innerRingGroup.add(innerRingMesh);

    // Gimbal accent lugs (4 distinct brackets)
    const lugGeo = trackGeo(new THREE.BoxGeometry(0.14, 0.14, 0.2));
    const blueGlowMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        metalness: 0.35,
        roughness: 0.35,
        emissive: 0x2563eb,
        emissiveIntensity: 0.95,
      })
    );
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2;
      const lug = new THREE.Mesh(lugGeo, blueGlowMat);
      lug.position.set(Math.cos(angle) * 1.52, Math.sin(angle) * 1.52, 0);
      lug.rotation.z = angle;
      innerRingGroup.add(lug);
    }
    sculpture.add(innerRingGroup);

    // 4. Outer Orbital Ring (tilted violet metallic band)
    const outerRingGroup = new THREE.Group();
    outerRingGroup.rotation.x = Math.PI * 0.36;
    outerRingGroup.rotation.y = Math.PI * 0.16;
    const outerRingGeo = trackGeo(new THREE.TorusGeometry(1.98, 0.022, 16, 88));
    const purpleMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x8b5cf6,
        metalness: 0.72,
        roughness: 0.28,
        emissive: 0x6d28d9,
        emissiveIntensity: 0.55,
      })
    );
    const outerRingMesh = new THREE.Mesh(outerRingGeo, purpleMat);
    outerRingGroup.add(outerRingMesh);
    sculpture.add(outerRingGroup);

    // 5. Outer Beveled Octagonal Frame Segments (4 floating arcs)
    const arcGeo = trackGeo(new THREE.TorusGeometry(2.26, 0.015, 10, 28, Math.PI * 0.32));
    const arcMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x60a5fa,
        metalness: 0.85,
        roughness: 0.22,
        emissive: 0x1e40af,
        emissiveIntensity: 0.35,
      })
    );
    const arcGroup = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const arc = new THREE.Mesh(arcGeo, arcMat);
      arc.rotation.z = i * (Math.PI / 2) + 0.25;
      arcGroup.add(arc);
    }
    arcGroup.rotation.x = -0.35;
    arcGroup.rotation.y = 0.25;
    sculpture.add(arcGroup);

    // 6. Instanced Orbiting Micro-Nodes (efficient single draw call)
    const nodeCount = 24;
    const nodeGeo = trackGeo(new THREE.OctahedronGeometry(0.055, 0));
    const nodeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.6,
        roughness: 0.25,
        emissive: 0x3b82f6,
        emissiveIntensity: 0.45,
      })
    );
    const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const nodeRadii: number[] = [];
    const nodeAngles: number[] = [];
    const nodeHeights: number[] = [];
    const nodeSpeeds: number[] = [];
    for (let i = 0; i < nodeCount; i++) {
      const r = 1.7 + (i % 4) * 0.28 + ((i * 7) % 5) * 0.04;
      const a = (i / nodeCount) * Math.PI * 2;
      const y = Math.sin(i * 1.7) * 0.9;
      nodeRadii.push(r);
      nodeAngles.push(a);
      nodeHeights.push(y);
      nodeSpeeds.push(0.18 + (i % 3) * 0.08);
      _tempObj.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      const s = 0.75 + (i % 4) * 0.14;
      _tempObj.scale.set(s, s, s);
      _tempObj.updateMatrix();
      instancedNodes.setMatrixAt(i, _tempObj.matrix);
      _tempColor.setHex(i % 2 === 0 ? 0x60a5fa : 0xa855f7);
      instancedNodes.setColorAt(i, _tempColor);
    }
    instancedNodes.instanceMatrix.needsUpdate = true;
    if (instancedNodes.instanceColor) instancedNodes.instanceColor.needsUpdate = true;
    instancedNodes.computeBoundingSphere();
    sculpture.add(instancedNodes);

    // 7. Ambient Depth Particle Field (lightweight, capped for Android battery)
    const particleCount = isMobileViewport ? 75 : 150;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const spread = 9.5;
      pPositions[i * 3] = (Math.random() - 0.5) * spread;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 5.0 - 1.2;

      const mix = i % 3 === 0 ? 0xa855f7 : i % 3 === 1 ? 0x3b82f6 : 0x38bdf8;
      _tempColor.setHex(mix);
      pColors[i * 3] = _tempColor.r;
      pColors[i * 3 + 1] = _tempColor.g;
      pColors[i * 3 + 2] = _tempColor.b;
    }
    const particleGeo = trackGeo(new THREE.BufferGeometry());
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
    const particleMat = trackMat(
      new THREE.PointsMaterial({
        size: isMobileViewport ? 0.045 : 0.038,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
      })
    );
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer parallax targets
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerTarget.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerTarget.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    // Animation scheduling with proper software-WebGL pacing (`afterDraw`)
    let disposed = false;
    let frameId = 0;
    const clock = new THREE.Clock();

    const updateScene = (elapsed: number, delta: number) => {
      pointerCurrent.x = THREE.MathUtils.damp(pointerCurrent.x, pointerTarget.x, 4, delta);
      pointerCurrent.y = THREE.MathUtils.damp(pointerCurrent.y, pointerTarget.y, 4, delta);

      sculpture.rotation.y = elapsed * 0.14 + pointerCurrent.x * 0.35;
      sculpture.rotation.x = Math.sin(elapsed * 0.25) * 0.08 + pointerCurrent.y * 0.22;

      coreMesh.rotation.x = elapsed * 0.28;
      coreMesh.rotation.y = elapsed * 0.36;
      latticeLines.rotation.y = -elapsed * 0.18;
      latticeLines.rotation.z = elapsed * 0.12;

      innerRingGroup.rotation.z = elapsed * 0.22;
      innerRingGroup.rotation.x = 0.52 + Math.sin(elapsed * 0.4) * 0.12;
      outerRingGroup.rotation.z = -elapsed * 0.16;
      arcGroup.rotation.z = elapsed * 0.11;

      particles.rotation.y = -elapsed * 0.03 + pointerCurrent.x * 0.08;
      particles.rotation.x = pointerCurrent.y * 0.04;

      for (let i = 0; i < nodeCount; i++) {
        const a = nodeAngles[i] + elapsed * nodeSpeeds[i];
        const r = nodeRadii[i];
        const y = nodeHeights[i] + Math.sin(elapsed * 0.8 + i) * 0.14;
        _tempObj.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
        _tempObj.rotation.set(elapsed + i, elapsed * 0.7, 0);
        const s = 0.75 + (i % 4) * 0.14;
        _tempObj.scale.set(s, s, s);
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
          if (disposed) {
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
      if (disposed) return;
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

    if (prefersReducedMotion) {
      updateScene(0.6, 0.016);
      renderer.render(scene, camera);
    } else {
      tick();
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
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
        className={`relative flex items-center justify-center overflow-hidden ${className}`}
      >
        <div className="relative w-64 h-64 sm:w-80 sm:h-80">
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
