'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Check WebGL availability
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) {
      return;
    }

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene, Camera, Renderer (Neumorphic Studio Atmosphere)
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xeef2f7, 0.035);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 24;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 2. Bright Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const pointLightCoral = new THREE.PointLight(0xff5745, 2.5, 40);
    pointLightCoral.position.set(-15, 12, 10);
    scene.add(pointLightCoral);

    const pointLightWarm = new THREE.PointLight(0xffb088, 2, 40);
    pointLightWarm.position.set(15, -10, 8);
    scene.add(pointLightWarm);

    // 3. Central Tactile Geometric Ring Core
    const ringGeo = new THREE.TorusGeometry(6, 0.25, 16, 100);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xff5745,
      roughness: 0.2,
      metalness: 0.1,
      transparent: true,
      opacity: 0.15,
    });
    const centralRing = new THREE.Mesh(ringGeo, ringMat);
    centralRing.position.set(6, 0, -2);
    scene.add(centralRing);

    // Inner subtle sphere
    const sphereGeo = new THREE.IcosahedronGeometry(4, 2);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0xc9d3e0,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    const innerSphere = new THREE.Mesh(sphereGeo, sphereMat);
    centralRing.add(innerSphere);

    // 4. Subtle Floating Spheres (Tactile Neumorphic Droplets)
    const particleCount = 200;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 60;
      positions[i + 1] = (Math.random() - 0.5) * 50;
      positions[i + 2] = (Math.random() - 0.5) * 40;

      // Soft coral / slate pearl tones
      const r = Math.random();
      if (r < 0.3) {
        colors[i] = 1.0; colors[i + 1] = 0.34; colors[i + 2] = 0.27; // Coral
      } else {
        colors[i] = 0.82; colors[i + 1] = 0.85; colors[i + 2] = 0.90; // Pearl
      }
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.2,
      vertexColors: true,
      transparent: true,
      opacity: 0.5,
    });
    const floatingDust = new THREE.Points(particleGeo, particleMat);
    scene.add(floatingDust);

    // 5. Mouse parallax interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / height) * 2 - 1);
      mouseX = x * 2;
      mouseY = y * 2;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // 6. Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;
      camera.position.x = targetX * 1.2;
      camera.position.y = targetY * 1.2;
      camera.lookAt(0, 0, 0);

      centralRing.rotation.x = elapsedTime * 0.1;
      centralRing.rotation.y = elapsedTime * 0.15;
      floatingDust.rotation.y = elapsedTime * 0.02;

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      scene.clear();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
