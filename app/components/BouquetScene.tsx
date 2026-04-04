"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

// --- Types & Constants ---
interface PetalParticle {
  mesh: THREE.Mesh;
  velocity: THREE.Vector3;
  rotationSpeed: THREE.Vector3;
  life: number;
}

const PETAL_COLORS = ["#f6a4bb", "#e86f93", "#ffd48c", "#f4b155", "#f7c7d7"];

interface BouquetSceneProps {
  variant?: "pink" | "gold" | "lavender";
  title?: string;
  message?: string;
  image?: string;
}

// --- Helpers ---
function createPremiumMaterial(color: string, opacity = 1) {
  return new THREE.MeshPhysicalMaterial({
    color,
    side: THREE.DoubleSide,
    roughness: 0.42,
    metalness: 0.12,
    reflectivity: 0.5,
    clearcoat: 0.6,
    clearcoatRoughness: 0.1,
    sheen: 1,
    sheenColor: new THREE.Color("#ffffff"),
    transparent: opacity < 1,
    opacity,
  });
}

function createCardHalf(width: number, height: number, color: string, opacity = 1) {
  // Use Shape and ExtrudeGeometry for thickness and rounded corners
  const shape = new THREE.Shape();
  const radius = 0.12;
  const w = width / 2;
  const h = height / 2;

  shape.moveTo(-w + radius, -h);
  shape.lineTo(w - radius, -h);
  shape.quadraticCurveTo(w, -h, w, -h + radius);
  shape.lineTo(w, h - radius);
  shape.quadraticCurveTo(w, h, w - radius, h);
  shape.lineTo(-w + radius, h);
  shape.quadraticCurveTo(-w, h, -w, h - radius);
  shape.lineTo(-w, -h + radius);
  shape.quadraticCurveTo(-w, -h, -w + radius, -h);

  const extrudeSettings = {
    steps: 1,
    depth: 0.022,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.005,
    bevelOffset: 0,
    bevelSegments: 3,
  };

  const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  const material = createPremiumMaterial(color, opacity);
  const mesh = new THREE.Mesh(geometry, material);
  
  // Center the geometry for pivot manipulation
  mesh.position.x = width / 2;
  
  return mesh;
}

function createSceneObjects(variant: string) {
  const root = new THREE.Group();

  const colorMap = {
    pink: { inside: "#fffcf9", cover: "#f5d4bc", crease: "#d4a98a" },
    gold: { inside: "#fffdf0", cover: "#e8c566", crease: "#b39446" },
    lavender: { inside: "#fdfaff", cover: "#cfc1d6", crease: "#a392ab" },
  } as const;

  const colors = colorMap[variant as keyof typeof colorMap] || colorMap.pink;

  // New mesh structure: we keep pivots for the card halves
  const insideLeft = createCardHalf(2.2, 3.55, colors.inside, 0);
  insideLeft.position.x = -2.2; // Move it so the right edge of the mesh is at 0
  root.add(insideLeft);

  const insideRight = createCardHalf(2.2, 3.55, colors.inside, 0);
  insideRight.position.x = 0; // The left edge is at 0
  root.add(insideRight);

  const coverPivot = new THREE.Group();
  const frontCover = createCardHalf(2.2, 3.55, colors.cover);
  frontCover.position.x = 0; // Rotates around the edge
  frontCover.position.z = 0.025; // Slightly offset for thickness
  coverPivot.add(frontCover);
  root.add(coverPivot);

  // Decorative Crease (Subtle line)
  const crease = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, -1.78, 0.03),
      new THREE.Vector3(0, 1.78, 0.03),
    ]),
    new THREE.LineBasicMaterial({ color: colors.crease, transparent: true, opacity: 0.4 })
  );
  root.add(crease);

  // Default Fixed Rotation
  root.rotation.x = -0.12;
  root.rotation.y = 0.28;

  return {
    root,
    coverPivot,
    insideMaterials: [
      insideLeft.material as THREE.MeshPhysicalMaterial,
      insideRight.material as THREE.MeshPhysicalMaterial,
    ],
  };
}

export function BouquetScene({ 
  variant = "pink", 
  title = "For You", 
  message = "Every bloom opens for you.",
  image = "/bouquet-illustration.svg"
}: BouquetSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [showBouquet, setShowBouquet] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const openRef = useRef(isOpen);
  const particlesRef = useRef<PetalParticle[]>([]);

  const spawnRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    openRef.current = isOpen;
    if (isOpen) {
      // Delay the bouquet reveal to sync with card opening
      const bouquetTimer = setTimeout(() => setShowBouquet(true), 420);
      const bannerTimer = setTimeout(() => setShowBanner(true), 900);
      if (spawnRef.current) spawnRef.current();
      return () => {
        clearTimeout(bouquetTimer);
        clearTimeout(bannerTimer);
      };
    } else {
      setShowBouquet(false);
      setShowBanner(false);
    }
  }, [isOpen]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0.1, 9);

    scene.add(new THREE.AmbientLight("#fff5ee", 1.8));

    const mainLight = new THREE.SpotLight("#ffffff", 140);
    mainLight.position.set(4, 10, 10);
    mainLight.angle = Math.PI / 6;
    mainLight.penumbra = 0.5;
    mainLight.castShadow = true;
    scene.add(mainLight);

    const fillLight = new THREE.PointLight("#ffdccb", 50);
    fillLight.position.set(-8, 3, 5);
    scene.add(fillLight);

    const { root, coverPivot, insideMaterials } = createSceneObjects(variant);
    scene.add(root);

    const petalGeo = new THREE.CircleGeometry(0.08, 6);
    petalGeo.scale(1, 1.4, 1);
    const petalMaterials = PETAL_COLORS.map(color => 
      new THREE.MeshPhysicalMaterial({
        color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85,
        roughness: 0.6,
        sheen: 0.5,
      })
    );

    const state = {
      coverAngle: 0,
      insideAlpha: 0,
    };

    const PI2 = Math.PI * 2;
    const spawnPetalBurst = () => {
      const count = 50;
      for (let i = 0; i < count; i++) {
        const material = petalMaterials[Math.floor(Math.random() * petalMaterials.length)];
        const mesh = new THREE.Mesh(petalGeo, material);
        mesh.position.set(
          (Math.random() - 0.5) * 10,
          6 + Math.random() * 4,
          (Math.random() - 0.5) * 5
        );
        mesh.rotation.set(Math.random() * PI2, Math.random() * PI2, Math.random() * PI2);
        scene.add(mesh);
        particlesRef.current.push({
          mesh,
          velocity: new THREE.Vector3(
            (Math.random() - 0.5) * 0.03,
            -0.04 - Math.random() * 0.06,
            (Math.random() - 0.5) * 0.03
          ),
          rotationSpeed: new THREE.Vector3(
            Math.random() * 0.12,
            Math.random() * 0.12,
            Math.random() * 0.12
          ),
          life: 1.0,
        });
      }
    };

    spawnRef.current = spawnPetalBurst;

    const resize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      const isMobile = width < 720;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = isMobile ? 10.5 : 9;
      camera.updateProjectionMatrix();
      root.scale.setScalar(isMobile ? 0.95 : 1.25);
    };

    // Interaction handled by the HTML button now

    let frameId = 0;
    const startTime = performance.now();

    let scrollY = 0;
    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    const animate = () => {
      const elapsed = (performance.now() - startTime) / 1000;

      // Physics Loop
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.velocity.y -= 0.0006;
        p.velocity.x += Math.sin(elapsed + p.mesh.position.y) * 0.0003;
        p.mesh.position.add(p.velocity);
        p.mesh.rotation.x += p.rotationSpeed.x;
        p.mesh.rotation.y += p.rotationSpeed.y;
        p.mesh.rotation.z += p.rotationSpeed.z;
        if (p.mesh.position.y < -7) {
          scene.remove(p.mesh);
          particlesRef.current.splice(i, 1);
        }
      }

      // Smooth Card Animation
      const targetAngle = openRef.current ? -2.7 : 0;
      state.coverAngle += (targetAngle - state.coverAngle) * 0.12;
      coverPivot.rotation.y = state.coverAngle;

      const targetAlpha = openRef.current ? 1 : 0;
      state.insideAlpha += (targetAlpha - state.insideAlpha) * 0.12;
      insideMaterials.forEach(m => { m.opacity = state.insideAlpha; });

      // Dynamic Tilt based on Scroll
      const tiltX = (scrollY * 0.00018) % 0.1;
      const tiltY = Math.sin(scrollY * 0.001) * 0.05;
      root.rotation.x = -0.12 + tiltX;
      root.rotation.y = 0.28 + tiltY;
      root.position.y = Math.sin(elapsed * 0.8) * 0.06;

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    resize();
    animate();

    container.addEventListener("pointerdown", (e) => container.setPointerCapture(e.pointerId));
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", handleScroll);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", handleScroll);
      container.removeEventListener("pointerup", () => {});
      scene.traverse(obj => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant]); // Re-create on variant change

  return (
    <div className="card-scene">
      <div className={`card-romance-glow${isOpen ? " is-open" : ""}`} />
      <div className={`card-shimmer${isOpen ? " is-open" : ""}`} />
      <div className="bouquet-canvas" ref={containerRef} />

      <AnimatePresence>
        {!isOpen && (
          <motion.div
            key="seal"
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.96 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="card-seal"
          >
            <p className="card-seal-kicker">A sealed love note</p>
            <h3>Open this when you want to feel extra loved.</h3>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`bouquet-wrapper${showBouquet ? " is-open" : ""}`} aria-hidden="true">
        <div className="bouquet-layer layer-back">
          <img src={image} alt="" className="bouquet-image" />
        </div>
        <div className="bouquet-layer layer-mid">
          <img src={image} alt="" className="bouquet-image" />
        </div>
        <div className="bouquet-layer layer-front">
          <img src={image} alt="" className="bouquet-image" />
        </div>
      </div>

      <AnimatePresence>
        {showBanner && (
          <motion.div
            key="banner"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="floating-banner"
          >
            <p className="floating-banner-kicker">{title}</p>
            <h3>{message}</h3>
            <p className="floating-banner-text">A little love note, floating just for you.</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`card-action-row${isOpen ? " is-open" : ""}`}>
        {!isOpen ? (
          <motion.button
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="open-card-btn"
            onClick={() => setIsOpen(true)}
          >
            Unseal My Heart 🌸
          </motion.button>
        ) : (
          <motion.button
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="close-card-btn"
            onClick={() => setIsOpen(false)}
          >
            Close Card
          </motion.button>
        )}
      </div>
    </div>
  );
}

export function PetalRain() {
  return null;
}
