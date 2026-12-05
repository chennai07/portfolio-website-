import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export const CAMERA_PRESETS = {
  hero: { label: 'Hero 3/4', position: [2.75, 0.78, 3.35], target: [0, 0.05, 0] },
  profile: { label: 'Profile', position: [3.85, 0.15, 0.12], target: [0, 0.05, 0] },
  driver: { label: 'Driver Detail', position: [1.95, -0.1, 1.55], target: [0.65, -0.15, 0] },
  arch: { label: 'Top Arch', position: [0.15, 2.95, 2.35], target: [0, 0.15, 0] },
};

const LIGHTING_CONFIGS = {
  obsidian: {
    bg: 0x07080c,
    keyColor: 0xffffff,
    keyIntensity: 2.3,
    rimColor1: 0x3b82f6,
    rimIntensity1: 4.2,
    rimColor2: 0x8b5cf6,
    rimIntensity2: 3.4,
    envIntensity: 0.95,
  },
  neon: {
    bg: 0x05070e,
    keyColor: 0xe0f2fe,
    keyIntensity: 1.8,
    rimColor1: 0x22d3ee,
    rimIntensity1: 5.5,
    rimColor2: 0xd946ef,
    rimIntensity2: 4.8,
    envIntensity: 0.85,
  },
  gallery: {
    bg: 0x12151f,
    keyColor: 0xfff7ed,
    keyIntensity: 3.0,
    rimColor1: 0xfde68a,
    rimIntensity1: 2.2,
    rimColor2: 0x93c5fd,
    rimIntensity2: 2.2,
    envIntensity: 1.25,
  },
};

export default function Veloce3DCanvas({
  finish,
  cushion,
  lighting = 'obsidian',
  autoRotate = true,
  exploded = false,
  wireframe = false,
  cameraPreset = 'hero',
  resetTrigger = 0,
}) {
  const containerRef = useRef(null);
  const [webglError, setWebglError] = useState(false);

  const stateRef = useRef({
    autoRotate,
    exploded,
    wireframe,
  });
  stateRef.current = { autoRotate, exploded, wireframe };

  const sceneRefs = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 600;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(LIGHTING_CONFIGS.obsidian.bg);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    scene.environmentIntensity = LIGHTING_CONFIGS.obsidian.envIntensity;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(...CAMERA_PRESETS.hero.position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 1.85;
    controls.maxDistance = 6.5;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI * 0.62;
    controls.target.set(...CAMERA_PRESETS.hero.target);
    controls.autoRotate = stateRef.current.autoRotate;
    controls.autoRotateSpeed = 1.15;

    // Studio Lights
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
    keyLight.position.set(3.5, 5, 4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight1 = new THREE.SpotLight(0x3b82f6, 4.2, 18, Math.PI / 4, 0.6);
    rimLight1.position.set(-4, 2.2, -3);
    scene.add(rimLight1);

    const rimLight2 = new THREE.SpotLight(0x8b5cf6, 3.4, 18, Math.PI / 4, 0.6);
    rimLight2.position.set(4, 1.5, -3.5);
    scene.add(rimLight2);

    const fillLight = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(fillLight);

    // Materials (swapped dynamically without rebuilding geometry)
    const shellMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(finish.shellHex),
      metalness: finish.metalness,
      roughness: finish.roughness,
      clearcoat: finish.clearcoat,
      clearcoatRoughness: 0.15,
    });

    const metalTrimMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(finish.trimHex),
      metalness: 0.92,
      roughness: 0.22,
    });

    const cushionMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(cushion.hex),
      roughness: cushion.roughness,
      metalness: 0.05,
    });

    const ledMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(finish.ledHex),
      emissive: new THREE.Color(finish.ledHex),
      emissiveIntensity: 2.2,
      roughness: 0.2,
      metalness: 0.1,
    });

    const driverPlateMaterial = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.85,
      roughness: 0.28,
    });

    const coilMaterial = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.95,
      roughness: 0.18,
    });

    const acousticMeshMaterial = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.4,
      roughness: 0.7,
    });

    // Headphone Assembly Group
    const productGroup = new THREE.Group();
    productGroup.position.y = 0.05;
    scene.add(productGroup);

    // 1. Sculpted Headband Outer Spring
    const bandPoints = [
      new THREE.Vector3(-0.88, 0.22, 0),
      new THREE.Vector3(-0.92, 0.72, 0),
      new THREE.Vector3(-0.56, 1.12, 0),
      new THREE.Vector3(0, 1.24, 0),
      new THREE.Vector3(0.56, 1.12, 0),
      new THREE.Vector3(0.92, 0.72, 0),
      new THREE.Vector3(0.88, 0.22, 0),
    ];
    const outerCurve = new THREE.CatmullRomCurve3(bandPoints);
    const outerBandGeo = new THREE.TubeGeometry(outerCurve, 72, 0.062, 20, false);
    const outerBandMesh = new THREE.Mesh(outerBandGeo, shellMaterial);
    outerBandMesh.scale.set(1, 1, 2.35);
    outerBandMesh.castShadow = true;
    productGroup.add(outerBandMesh);

    // Headband Inner Cushion Pad
    const padPoints = [
      new THREE.Vector3(-0.62, 0.96, 0),
      new THREE.Vector3(-0.34, 1.13, 0),
      new THREE.Vector3(0, 1.17, 0),
      new THREE.Vector3(0.34, 1.13, 0),
      new THREE.Vector3(0.62, 0.96, 0),
    ];
    const padCurve = new THREE.CatmullRomCurve3(padPoints);
    const padGeo = new THREE.TubeGeometry(padCurve, 48, 0.058, 18, false);
    const padMesh = new THREE.Mesh(padGeo, cushionMaterial);
    padMesh.scale.set(1, 1, 2.05);
    padMesh.castShadow = true;
    productGroup.add(padMesh);

    // Build Left (-1) and Right (+1) Earcup Assemblies
    const earcupParts = [];

    [-1, 1].forEach((side) => {
      // Slider Stem & Yoke
      const stemGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.36, 20);
      const stemMesh = new THREE.Mesh(stemGeo, metalTrimMaterial);
      stemMesh.position.set(side * 0.89, 0.08, 0);
      stemMesh.rotation.z = side * -0.08;
      stemMesh.castShadow = true;
      productGroup.add(stemMesh);

      const yokeGeo = new THREE.TorusGeometry(0.52, 0.028, 16, 48, Math.PI * 0.92);
      const yokeMesh = new THREE.Mesh(yokeGeo, metalTrimMaterial);
      yokeMesh.position.set(side * 0.89, -0.22, 0);
      yokeMesh.rotation.y = Math.PI / 2;
      yokeMesh.rotation.z = -Math.PI * 0.46;
      yokeMesh.castShadow = true;
      productGroup.add(yokeMesh);

      // Pivot Earcup Group
      const cupGroup = new THREE.Group();
      cupGroup.position.set(side * 0.84, -0.24, 0);
      cupGroup.rotation.z = side * -0.07;
      productGroup.add(cupGroup);

      // A) Cushion Assembly (slides inward when exploded)
      const cushionGroup = new THREE.Group();
      const cushionGeo = new THREE.TorusGeometry(0.38, 0.125, 28, 64);
      const cushionMesh = new THREE.Mesh(cushionGeo, cushionMaterial);
      cushionMesh.rotation.y = Math.PI / 2;
      cushionMesh.scale.set(1, 1.14, 0.92);
      cushionMesh.castShadow = true;
      cushionGroup.add(cushionMesh);

      const grilleGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.03, 40);
      const grilleMesh = new THREE.Mesh(grilleGeo, acousticMeshMaterial);
      grilleMesh.rotation.z = Math.PI / 2;
      grilleMesh.scale.set(1.12, 1, 0.9);
      grilleMesh.position.x = side * 0.02;
      cushionGroup.add(grilleMesh);

      cupGroup.add(cushionGroup);

      // B) Internal Acoustic Driver Assembly (revealed on Exploded View)
      const driverGroup = new THREE.Group();
      const baffleGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.04, 48);
      const baffleMesh = new THREE.Mesh(baffleGeo, driverPlateMaterial);
      baffleMesh.rotation.z = Math.PI / 2;
      baffleMesh.scale.set(1.12, 1, 0.92);
      baffleMesh.position.x = side * 0.06;
      driverGroup.add(baffleMesh);

      const diaphragmGeo = new THREE.ConeGeometry(0.21, 0.07, 36, 1, true);
      const diaphragmMesh = new THREE.Mesh(diaphragmGeo, metalTrimMaterial);
      diaphragmMesh.rotation.z = side * (Math.PI / 2);
      diaphragmMesh.position.x = side * 0.08;
      driverGroup.add(diaphragmMesh);

      const coilGeo = new THREE.TorusGeometry(0.14, 0.016, 16, 48);
      const coilMesh = new THREE.Mesh(coilGeo, coilMaterial);
      coilMesh.rotation.y = Math.PI / 2;
      coilMesh.position.x = side * 0.09;
      driverGroup.add(coilMesh);

      cupGroup.add(driverGroup);

      // C) Outer Sculpted Shell + LED Halo (slides outward on Exploded View)
      const shellGroup = new THREE.Group();
      const bodyGeo = new THREE.CylinderGeometry(0.41, 0.46, 0.18, 48);
      const bodyMesh = new THREE.Mesh(bodyGeo, shellMaterial);
      bodyMesh.rotation.z = Math.PI / 2;
      bodyMesh.scale.set(1.12, 1, 0.92);
      bodyMesh.position.x = side * 0.14;
      bodyMesh.castShadow = true;
      shellGroup.add(bodyMesh);

      const capGeo = new THREE.SphereGeometry(0.41, 40, 24, 0, Math.PI * 2, 0, Math.PI * 0.38);
      const capMesh = new THREE.Mesh(capGeo, shellMaterial);
      capMesh.rotation.z = side * (-Math.PI / 2);
      capMesh.scale.set(0.92, 0.55, 1.12);
      capMesh.position.x = side * 0.21;
      capMesh.castShadow = true;
      shellGroup.add(capMesh);

      const ledGeo = new THREE.TorusGeometry(0.36, 0.014, 16, 64);
      const ledMesh = new THREE.Mesh(ledGeo, ledMaterial);
      ledMesh.rotation.y = Math.PI / 2;
      ledMesh.scale.set(1, 1.12, 0.92);
      ledMesh.position.x = side * 0.245;
      shellGroup.add(ledMesh);

      const badgeGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.02, 32);
      const badgeMesh = new THREE.Mesh(badgeGeo, metalTrimMaterial);
      badgeMesh.rotation.z = Math.PI / 2;
      badgeMesh.position.x = side * 0.345;
      shellGroup.add(badgeMesh);

      cupGroup.add(shellGroup);

      earcupParts.push({
        side,
        cushionGroup,
        driverGroup,
        shellGroup,
      });
    });

    // Studio Pedestal Stage
    const stageGeo = new THREE.CylinderGeometry(1.55, 1.65, 0.07, 64);
    const stageMat = new THREE.MeshStandardMaterial({
      color: 0x0c0f16,
      metalness: 0.75,
      roughness: 0.25,
    });
    const stageMesh = new THREE.Mesh(stageGeo, stageMat);
    stageMesh.position.y = -1.06;
    stageMesh.receiveShadow = true;
    scene.add(stageMesh);

    const stageRingGeo = new THREE.TorusGeometry(1.56, 0.01, 16, 96);
    const stageRingMesh = new THREE.Mesh(stageRingGeo, ledMaterial);
    stageRingMesh.rotation.x = Math.PI / 2;
    stageRingMesh.position.y = -1.025;
    scene.add(stageRingMesh);

    // Floor plane to catch subtle studio glow
    const floorGeo = new THREE.PlaneGeometry(24, 24);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x06070a,
      roughness: 0.85,
      metalness: 0.2,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -1.1;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    // Camera transition target refs
    const cameraAnim = {
      active: false,
      targetPos: new THREE.Vector3(...CAMERA_PRESETS.hero.position),
      targetLook: new THREE.Vector3(...CAMERA_PRESETS.hero.target),
    };

    controls.addEventListener('start', () => {
      cameraAnim.active = false;
    });

    sceneRefs.current = {
      scene,
      camera,
      controls,
      renderer,
      keyLight,
      rimLight1,
      rimLight2,
      shellMaterial,
      metalTrimMaterial,
      cushionMaterial,
      ledMaterial,
      driverPlateMaterial,
      coilMaterial,
      acousticMeshMaterial,
      cameraAnim,
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let animFrameId;
    let explodeProgress = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Gentle levitation when idle
      productGroup.position.y = 0.05 + Math.sin(elapsed * 1.4) * 0.035;

      // Exploded view interpolation
      const targetExplode = stateRef.current.exploded ? 1 : 0;
      explodeProgress += (targetExplode - explodeProgress) * 0.09;

      earcupParts.forEach(({ side, cushionGroup, driverGroup, shellGroup }) => {
        cushionGroup.position.x = side * -0.14 * explodeProgress;
        driverGroup.position.x = side * 0.22 * explodeProgress;
        shellGroup.position.x = side * 0.56 * explodeProgress;
      });

      // Smooth camera preset transition
      if (cameraAnim.active) {
        camera.position.lerp(cameraAnim.targetPos, 0.08);
        controls.target.lerp(cameraAnim.targetLook, 0.08);
        if (camera.position.distanceTo(cameraAnim.targetPos) < 0.02) {
          cameraAnim.active = false;
        }
      }

      controls.autoRotate = stateRef.current.autoRotate;
      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrameId);
      resizeObserver.disconnect();
      controls.dispose();
      pmremGenerator.dispose();
      envTexture.dispose();
      renderer.dispose();
    };
  }, []);

  // Update Materials when Finish or Cushion changes
  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs) return;

    refs.shellMaterial.color.set(finish.shellHex);
    refs.shellMaterial.metalness = finish.metalness;
    refs.shellMaterial.roughness = finish.roughness;
    refs.shellMaterial.clearcoat = finish.clearcoat;
    refs.shellMaterial.needsUpdate = true;

    refs.metalTrimMaterial.color.set(finish.trimHex);
    refs.ledMaterial.color.set(finish.ledHex);
    refs.ledMaterial.emissive.set(finish.ledHex);

    refs.cushionMaterial.color.set(cushion.hex);
    refs.cushionMaterial.roughness = cushion.roughness;
  }, [finish, cushion]);

  // Update Wireframe toggle
  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs) return;
    [
      refs.shellMaterial,
      refs.metalTrimMaterial,
      refs.cushionMaterial,
      refs.driverPlateMaterial,
      refs.coilMaterial,
      refs.acousticMeshMaterial,
    ].forEach((mat) => {
      mat.wireframe = wireframe;
    });
  }, [wireframe]);

  // Update Studio Lighting Preset
  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs) return;
    const cfg = LIGHTING_CONFIGS[lighting] || LIGHTING_CONFIGS.obsidian;
    refs.scene.background.setHex(cfg.bg);
    refs.scene.environmentIntensity = cfg.envIntensity;
    refs.keyLight.color.setHex(cfg.keyColor);
    refs.keyLight.intensity = cfg.keyIntensity;
    refs.rimLight1.color.setHex(cfg.rimColor1);
    refs.rimLight1.intensity = cfg.rimIntensity1;
    refs.rimLight2.color.setHex(cfg.rimColor2);
    refs.rimLight2.intensity = cfg.rimIntensity2;
  }, [lighting]);

  // Trigger Camera Preset Animation
  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs) return;
    const preset = CAMERA_PRESETS[cameraPreset] || CAMERA_PRESETS.hero;
    refs.cameraAnim.targetPos.set(...preset.position);
    refs.cameraAnim.targetLook.set(...preset.target);
    refs.cameraAnim.active = true;
  }, [cameraPreset, resetTrigger]);

  if (webglError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-obsidian-950 p-6 text-center text-slate-300">
        <img
          src="/images/project-spatial-commerce.jpg"
          alt="Veloce 3D Studio Preview"
          className="mb-4 max-h-72 rounded-2xl border border-white/10 object-cover"
        />
        <p className="font-display text-lg font-semibold text-white">
          WebGL 3D Context Unavailable
        </p>
        <p className="mt-1 max-w-md text-xs text-slate-400">
          Your current browser environment has WebGL disabled. Hardware-accelerated WebGL is
          required for interactive 3D orbiting.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-full w-full cursor-grab active:cursor-grabbing select-none"
      aria-label="Interactive 3D Veloce AERO-1 Headphones Viewport"
    />
  );
}
