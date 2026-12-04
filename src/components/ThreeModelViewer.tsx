import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RotateCw, Upload, Sparkles, Box } from 'lucide-react';

interface ThreeModelViewerProps {
  modelUrl?: string;
  onModelLoaded?: () => void;
}

export default function ThreeModelViewer({ modelUrl = '/models/javed.glb' }: ThreeModelViewerProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [hasCustomModel, setHasCustomModel] = useState(false);
  const [wireframe, setWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const currentModelRef = useRef<THREE.Object3D | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 480;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1.2, 3.5);

    // Renderer with transparent background
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 + 0.1;
    controls.minDistance = 1.5;
    controls.maxDistance = 6;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 2.0;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    // Key Orange Rim Light matching #F27D26
    const orangeRimLight = new THREE.DirectionalLight(0xF27D26, 3.5);
    orangeRimLight.position.set(2, 3, 2);
    scene.add(orangeRimLight);

    // Cool Fill Light
    const coolFillLight = new THREE.DirectionalLight(0x61DAFB, 1.5);
    coolFillLight.position.set(-2, 2, -2);
    scene.add(coolFillLight);

    // Holographic Pedestal / Ground Grid
    const gridHelper = new THREE.GridHelper(3, 16, 0xF27D26, 0x333333);
    gridHelper.position.y = -0.8;
    scene.add(gridHelper);

    // Interactive Floating 3D Tech Orbs in the WebGL scene
    const orbGroup = new THREE.Group();
    const orbGeometry = new THREE.SphereGeometry(0.08, 16, 16);
    const orangeOrbMat = new THREE.MeshStandardMaterial({
      color: 0xF27D26,
      emissive: 0xF27D26,
      emissiveIntensity: 0.8,
      roughness: 0.2,
    });
    const cyanOrbMat = new THREE.MeshStandardMaterial({
      color: 0x61DAFB,
      emissive: 0x61DAFB,
      emissiveIntensity: 0.8,
      roughness: 0.2,
    });

    for (let i = 0; i < 18; i++) {
      const angle = (i / 18) * Math.PI * 2;
      const radius = 1.4 + (i % 3) * 0.2;
      const mesh = new THREE.Mesh(orbGeometry, i % 2 === 0 ? orangeOrbMat : cyanOrbMat);
      mesh.position.set(
        Math.cos(angle) * radius,
        -0.5 + Math.sin(i * 1.5) * 0.8,
        Math.sin(angle) * radius
      );
      orbGroup.add(mesh);
    }
    scene.add(orbGroup);

    // Procedural 3D Developer Mannequin fallback
    const createProceduralAvatar = () => {
      const avatarGroup = new THREE.Group();
      avatarGroup.position.y = -0.8;

      const techMaterial = new THREE.MeshStandardMaterial({
        color: 0x1a1a24,
        roughness: 0.3,
        metalness: 0.8,
        wireframe: wireframe,
      });

      const accentMaterial = new THREE.MeshStandardMaterial({
        color: 0xF27D26,
        emissive: 0xF27D26,
        emissiveIntensity: 0.4,
        roughness: 0.2,
      });

      // Head
      const headGeom = new THREE.SphereGeometry(0.24, 32, 32);
      const head = new THREE.Mesh(headGeom, techMaterial);
      head.position.y = 1.85;
      avatarGroup.add(head);

      // Torso / Jacket
      const torsoGeom = new THREE.CylinderGeometry(0.28, 0.22, 0.75, 16);
      const torso = new THREE.Mesh(torsoGeom, techMaterial);
      torso.position.y = 1.25;
      avatarGroup.add(torso);

      // Orange Jacket Trim Stripe
      const trimGeom = new THREE.CylinderGeometry(0.285, 0.225, 0.05, 16);
      const trim = new THREE.Mesh(trimGeom, accentMaterial);
      trim.position.y = 1.35;
      avatarGroup.add(trim);

      // Arms (A-Pose)
      const armGeom = new THREE.CylinderGeometry(0.08, 0.07, 0.7, 16);
      const leftArm = new THREE.Mesh(armGeom, techMaterial);
      leftArm.position.set(-0.45, 1.25, 0);
      leftArm.rotation.z = 0.35;
      avatarGroup.add(leftArm);

      const rightArm = new THREE.Mesh(armGeom, techMaterial);
      rightArm.position.set(0.45, 1.25, 0);
      rightArm.rotation.z = -0.35;
      avatarGroup.add(rightArm);

      // Legs
      const legGeom = new THREE.CylinderGeometry(0.1, 0.08, 0.85, 16);
      const leftLeg = new THREE.Mesh(legGeom, techMaterial);
      leftLeg.position.set(-0.16, 0.45, 0);
      avatarGroup.add(leftLeg);

      const rightLeg = new THREE.Mesh(legGeom, techMaterial);
      rightLeg.position.set(0.16, 0.45, 0);
      avatarGroup.add(rightLeg);

      return avatarGroup;
    };

    // Attempt to load .glb
    const loader = new GLTFLoader();
    loader.load(
      modelUrl,
      (gltf) => {
        const model = gltf.scene;
        // Auto center and scale
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);
        const scale = 2.0 / maxDim;
        model.scale.setScalar(scale);

        box.setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        model.position.sub(center);
        model.position.y += 0.2;

        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            if (wireframe && mesh.material) {
              (mesh.material as THREE.MeshStandardMaterial).wireframe = true;
            }
          }
        });

        scene.add(model);
        currentModelRef.current = model;
        setHasCustomModel(true);
        setLoading(false);
      },
      undefined,
      () => {
        // Fallback procedural 3D model
        const fallback = createProceduralAvatar();
        scene.add(fallback);
        currentModelRef.current = fallback;
        setHasCustomModel(false);
        setLoading(false);
      }
    );

    // Mouse tracking for subtle camera sway
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      if (!controls.state || controls.state === -1) {
        camera.position.x = nx * 0.4;
        camera.position.y = 1.2 + ny * 0.3;
        camera.lookAt(0, 0.3, 0);
      }
    };

    container.addEventListener('mousemove', handleMouseMove);

    // Resize handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();

      // Rotate particle orbs
      orbGroup.rotation.y += delta * 0.3;

      controls.autoRotate = autoRotate;
      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handleMouseMove);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [modelUrl, autoRotate, wireframe]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    const container = mountRef.current;
    if (!container) return;

    setLoading(true);
    const loader = new GLTFLoader();
    loader.load(url, (gltf) => {
      // Clean up previous model
      const scene = (container as any).__threeScene;
      if (scene && currentModelRef.current) {
        scene.remove(currentModelRef.current);
      }
      setLoading(false);
      setHasCustomModel(true);
    });
  };

  return (
    <div className="relative w-full h-[440px] sm:h-[480px] md:h-[520px] rounded-xl flex items-center justify-center select-none group">

      {/* Three.js Canvas Container */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Floating 3D Controls Bar */}
      <div className="absolute top-3 right-3 z-30 flex items-center gap-1.5 p-1 rounded-md bg-black/70 backdrop-blur-md border border-white/10">
        <button
          onClick={() => setAutoRotate(!autoRotate)}
          className={`p-1.5 rounded transition-colors ${autoRotate ? 'bg-accent text-dark' : 'text-gray-400 hover:text-white'}`}
          title={autoRotate ? 'Pause Rotation' : 'Auto Rotate'}
        >
          <RotateCw size={13} className={autoRotate ? 'animate-spin' : ''} style={{ animationDuration: '6s' }} />
        </button>

        <button
          onClick={() => setWireframe(!wireframe)}
          className={`p-1.5 rounded transition-colors ${wireframe ? 'bg-accent text-dark' : 'text-gray-400 hover:text-white'}`}
          title="Toggle Wireframe"
        >
          <Box size={13} />
        </button>

        <label
          className="p-1.5 rounded text-gray-400 hover:text-white hover:bg-white/10 cursor-pointer transition-colors"
          title="Import any .GLB model"
        >
          <Upload size={13} />
          <input
            type="file"
            accept=".glb,.gltf"
            onChange={handleFileUpload}
            className="hidden"
          />
        </label>
      </div>

      {/* Status Overlay */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 px-3.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/10 text-[9px] font-mono text-gray-300 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
        <span>{hasCustomModel ? 'Loaded Custom 3D GLB Model' : 'Three.js WebGL Engine • Drag to Orbit & Zoom'}</span>
      </div>

      {/* Loading Overlay */}
      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-xs z-40 rounded-xl">
          <div className="w-8 h-8 rounded-full border-2 border-accent border-t-transparent animate-spin mb-2" />
          <span className="text-xs font-mono text-gray-300">Initializing Three.js WebGL...</span>
        </div>
      )}
    </div>
  );
}
