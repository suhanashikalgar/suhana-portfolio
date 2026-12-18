
'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Orb() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.z = 5.4;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.2));

    const light1 = new THREE.PointLight(0x8db4ff, 45);
    light1.position.set(4, 3, 4);
    scene.add(light1);

    const light2 = new THREE.PointLight(0x3154ff, 28);
    light2.position.set(-4, -2, 2);
    scene.add(light2);

    const orbGroup = new THREE.Group();
    scene.add(orbGroup);

    const geometry = new THREE.IcosahedronGeometry(1.32, 5);

    const material = new THREE.MeshPhysicalMaterial({
      color: 0x527cff,
      metalness: 0.78,
      roughness: 0.18,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
    });

    const core = new THREE.Mesh(geometry, material);
    orbGroup.add(core);

    const ringMaterial = new THREE.MeshStandardMaterial({
      color: 0xa8c4ff,
      metalness: 0.9,
      roughness: 0.22,
      emissive: 0x315eff,
      emissiveIntensity: 0.65,
    });

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.78, 0.012, 12, 180),
      ringMaterial
    );
    ring1.rotation.set(Math.PI / 2.45, 0.15, -0.3);
    orbGroup.add(ring1);

    const ring2Material = ringMaterial.clone();
    ring2Material.color.setHex(0x7f9dff);
    ring2Material.emissiveIntensity = 0.35;

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.02, 0.006, 8, 180),
      ring2Material
    );
    ring2.rotation.set(Math.PI / 2.1, -0.45, 0.4);
    orbGroup.add(ring2);

    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 220;
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 5.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3;
    }

    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(positions, 3)
    );

    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: 0x9dbbff,
        size: 0.018,
        transparent: true,
        opacity: 0.65,
      })
    );

    scene.add(particles);

    const clock = new THREE.Clock();
    let animationId = 0;
    let pointerX = 0;
    let pointerY = 0;

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.3;
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.3;
    };

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();

      orbGroup.rotation.y += 0.0015;
      orbGroup.rotation.x =
        Math.sin(elapsed * 0.22) * 0.12 + pointerY;

      orbGroup.rotation.y += pointerX * 0.002;

      ring1.rotation.z += 0.0008;
      ring2.rotation.z -= 0.0006;

      particles.rotation.y += 0.00025;

      renderer.render(scene, camera);
    };

    const resizeObserver = new ResizeObserver(() => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });

    resizeObserver.observe(container);
    container.addEventListener('pointermove', handlePointerMove);

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);

      geometry.dispose();
      material.dispose();
      ring1.geometry.dispose();
      ring2.geometry.dispose();
      ringMaterial.dispose();
      ring2Material.dispose();
      particleGeometry.dispose();
      particles.material.dispose();

      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="orb-canvas"
      aria-label="Animated blue 3D abstract orb"
    />
  );
}
