"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let destroyed = false;
    let animId: number;

    const width = container.offsetWidth;
    const height = container.offsetHeight;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 0, 11);

    // Lighting
    const ambient = new THREE.AmbientLight(0x8B5E3C, 0.8);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xFFE0C8, 4);
    keyLight.position.set(6, 5, 8);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0xC4986E, 3, 25);
    fillLight.position.set(-6, 2, 4);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0x3D2114, 2, 20);
    rimLight.position.set(0, -6, 3);
    scene.add(rimLight);

    // --- Paper cards (old, faded, falling) ---
    const paperCardGeo = new THREE.BoxGeometry(2.4, 1.4, 0.018);
    const paperCards: { mesh: THREE.Mesh; speed: number; wobble: number; phase: number }[] = [];

    const paperColors = [0xC8B89A, 0xBDAA8E, 0xD4C4A8, 0xC0AE94, 0xB8A486, 0xCBBB9F];

    for (let i = 0; i < 7; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: paperColors[i % paperColors.length],
        metalness: 0.0,
        roughness: 0.95,
        transparent: true,
        opacity: 0.35 + Math.random() * 0.25,
      });
      const mesh = new THREE.Mesh(paperCardGeo, mat);
      mesh.position.set(
        3 + (Math.random() - 0.5) * 14,
        6 + Math.random() * 8,
        -4 - Math.random() * 5
      );
      mesh.rotation.set(
        (Math.random() - 0.5) * 0.6,
        (Math.random() - 0.5) * 0.8,
        (Math.random() - 0.5) * 0.5
      );
      scene.add(mesh);
      paperCards.push({
        mesh,
        speed: 0.008 + Math.random() * 0.008,
        wobble: Math.random() * 0.003,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // --- Digital loyalty card group ---
    const digitalGroup = new THREE.Group();
    digitalGroup.position.set(3.5, 0, 1.5);
    digitalGroup.rotation.set(0.08, -0.35, 0.04);
    scene.add(digitalGroup);

    // Card body
    const cardGeo = new THREE.BoxGeometry(3.2, 1.9, 0.04);
    const cardMat = new THREE.MeshStandardMaterial({
      color: 0x3D2114,
      metalness: 0.55,
      roughness: 0.3,
      emissive: 0x5B3A29,
      emissiveIntensity: 0.4,
    });
    const cardMesh = new THREE.Mesh(cardGeo, cardMat);
    digitalGroup.add(cardMesh);

    // Card shimmer edge
    const edgeGeo = new THREE.BoxGeometry(3.22, 1.92, 0.02);
    const edgeMat = new THREE.MeshStandardMaterial({
      color: 0xC4986E,
      metalness: 0.9,
      roughness: 0.1,
      emissive: 0xA67855,
      emissiveIntensity: 0.6,
      transparent: true,
      opacity: 0.5,
    });
    const edgeMesh = new THREE.Mesh(edgeGeo, edgeMat);
    edgeMesh.position.z = -0.03;
    digitalGroup.add(edgeMesh);

    // Stamp torus (main)
    const stampGeo = new THREE.TorusGeometry(0.48, 0.055, 16, 64);
    const stampMat = new THREE.MeshStandardMaterial({
      color: 0xE9D8C9,
      metalness: 0.95,
      roughness: 0.05,
      emissive: 0xC4986E,
      emissiveIntensity: 1.2,
    });
    const stampMesh = new THREE.Mesh(stampGeo, stampMat);
    stampMesh.position.set(-0.8, 0.3, 0.025);
    digitalGroup.add(stampMesh);

    // Inner stamp circle
    const innerGeo = new THREE.CircleGeometry(0.3, 32);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0xC4986E,
      emissive: 0xC4986E,
      emissiveIntensity: 0.5,
      side: THREE.DoubleSide,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    innerMesh.position.set(-0.8, 0.3, 0.026);
    digitalGroup.add(innerMesh);

    // Stamp dots (filled stamps)
    const dotGeo = new THREE.CircleGeometry(0.065, 16);
    const dotMat = new THREE.MeshStandardMaterial({
      color: 0xC4986E,
      emissive: 0xC4986E,
      emissiveIntensity: 0.9,
      side: THREE.DoubleSide,
    });
    const dotPositions = [
      [0.3, 0.35], [0.72, 0.35], [1.14, 0.35],
      [0.3, -0.1], [0.72, -0.1],
    ];
    dotPositions.forEach(([x, y]) => {
      const dot = new THREE.Mesh(dotGeo, dotMat);
      dot.position.set(x, y, 0.026);
      digitalGroup.add(dot);
    });

    // Card stripe
    const stripeGeo = new THREE.BoxGeometry(3.2, 0.28, 0.005);
    const stripeMat = new THREE.MeshStandardMaterial({
      color: 0x5B3A29,
      metalness: 0.3,
      roughness: 0.5,
    });
    const stripeMesh = new THREE.Mesh(stripeGeo, stripeMat);
    stripeMesh.position.set(0, -0.65, 0.023);
    digitalGroup.add(stripeMesh);

    // --- Second digital card (behind/tilted) ---
    const card2Group = new THREE.Group();
    card2Group.position.set(4.5, 1.2, 0.2);
    card2Group.rotation.set(0.12, -0.5, 0.08);
    scene.add(card2Group);

    const card2Geo = new THREE.BoxGeometry(3.2, 1.9, 0.04);
    const card2Mat = new THREE.MeshStandardMaterial({
      color: 0x2C1810,
      metalness: 0.5,
      roughness: 0.4,
      emissive: 0x3D2114,
      emissiveIntensity: 0.3,
      transparent: true,
      opacity: 0.75,
    });
    const card2Mesh = new THREE.Mesh(card2Geo, card2Mat);
    card2Group.add(card2Mesh);

    // --- Particles ---
    const particleCount = 350;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 28;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 22;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 18 - 3;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xC4986E,
      size: 0.055,
      transparent: true,
      opacity: 0.45,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Mouse parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.5;
      mouseY = (e.clientY / window.innerHeight - 0.5) * -0.3;
    };
    window.addEventListener("mousemove", onMouseMove);

    // Clock
    const clock = new THREE.Clock();

    const animate = () => {
      if (destroyed) return;
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth mouse parallax
      targetX += (mouseX - targetX) * 0.04;
      targetY += (mouseY - targetY) * 0.04;
      camera.position.x = targetX * 1.5;
      camera.position.y = targetY * 1.2;
      camera.lookAt(0, 0, 0);

      // Fall paper cards
      paperCards.forEach((pc, i) => {
        pc.mesh.position.y -= pc.speed;
        pc.mesh.position.x += Math.sin(t * 0.4 + pc.phase) * pc.wobble;
        pc.mesh.rotation.z += 0.0005 * (i % 2 === 0 ? 1 : -1);
        if (pc.mesh.position.y < -10) {
          pc.mesh.position.y = 10 + Math.random() * 4;
          pc.mesh.position.x = 3 + (Math.random() - 0.5) * 14;
        }
      });

      // Float digital card
      digitalGroup.position.y = Math.sin(t * 0.55) * 0.18;
      digitalGroup.rotation.y = -0.35 + Math.sin(t * 0.35) * 0.06;
      card2Group.position.y = 1.2 + Math.sin(t * 0.55 + 0.8) * 0.14;

      // Pulse stamp glow
      stampMat.emissiveIntensity = 1.0 + Math.sin(t * 2.2) * 0.35;
      innerMat.emissiveIntensity = 0.4 + Math.sin(t * 2.2) * 0.2;

      // Pulse fill light
      fillLight.intensity = 2.8 + Math.sin(t * 1.8) * 0.5;

      // Slowly rotate particles
      particles.rotation.y = t * 0.018;
      particles.rotation.x = t * 0.01;

      renderer.render(scene, camera);
    };

    animate();

    // Resize
    const onResize = () => {
      if (!container) return;
      const w = container.offsetWidth;
      const h = container.offsetHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      destroyed = true;
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      paperCardGeo.dispose();
      cardGeo.dispose();
      edgeGeo.dispose();
      stampGeo.dispose();
      innerGeo.dispose();
      dotGeo.dispose();
      stripeGeo.dispose();
      card2Geo.dispose();
      pGeo.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0" />;
}
