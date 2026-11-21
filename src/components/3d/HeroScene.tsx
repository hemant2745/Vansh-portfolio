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
      console.warn('WebGL not supported, using CSS fallback');
      return;
    }

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050814, 0.035);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 24;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 2. Ambient & Directional Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLightCyan = new THREE.PointLight(0x06b6d4, 3, 50);
    pointLightCyan.position.set(-15, 12, 10);
    scene.add(pointLightCyan);

    const pointLightPurple = new THREE.PointLight(0x8b5cf6, 3.5, 50);
    pointLightPurple.position.set(15, -10, 8);
    scene.add(pointLightPurple);

    const pointLightBlue = new THREE.PointLight(0x0284c7, 2.5, 40);
    pointLightBlue.position.set(0, 0, 15);
    scene.add(pointLightBlue);

    // 3. Central Animated Cyber Sphere
    const sphereGeo = new THREE.IcosahedronGeometry(7, 3);
    const sphereMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
      roughness: 0.2,
      metalness: 0.8,
    });
    const centralSphere = new THREE.Mesh(sphereGeo, sphereMat);
    centralSphere.position.set(6, 0, -2);
    scene.add(centralSphere);

    // Inner Glowing Core
    const innerGeo = new THREE.SphereGeometry(4, 24, 24);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      wireframe: true,
      transparent: true,
      opacity: 0.1,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    centralSphere.add(innerCore);

    // 4. Floating 3D University Badges / Tokens
    // 6 universities with authentic colors
    const universityThemes = [
      { name: 'Uttaranchal', color: 0x1e3a8a, border: 0xf59e0b, pos: [-11, 6, 2], rotSpeed: 0.008 },
      { name: 'LPU', color: 0xe11d48, border: 0xf43f5e, pos: [13, 7, -3], rotSpeed: -0.007 },
      { name: 'Manipal', color: 0xea580c, border: 0xfb923c, pos: [-12, -6, 1], rotSpeed: 0.009 },
      { name: 'Amity', color: 0xf59e0b, border: 0xfde68a, pos: [12, -7, 0], rotSpeed: -0.006 },
      { name: 'NMIMS', color: 0xdc2626, border: 0xf87171, pos: [-4, 9, -2], rotSpeed: 0.005 },
      { name: 'DPU Pune', color: 0x4338ca, border: 0x818cf8, pos: [8, -9, 3], rotSpeed: -0.008 },
    ];

    const floatingBadges: THREE.Group[] = [];

    universityThemes.forEach((item) => {
      const group = new THREE.Group();
      group.position.set(item.pos[0], item.pos[1], item.pos[2]);

      // Hexagonal / Rounded Token Shape
      const tokenGeo = new THREE.CylinderGeometry(1.5, 1.5, 0.25, 6);
      const tokenMat = new THREE.MeshStandardMaterial({
        color: item.color,
        roughness: 0.3,
        metalness: 0.8,
        transparent: true,
        opacity: 0.75,
      });
      const token = new THREE.Mesh(tokenGeo, tokenMat);
      token.rotation.x = Math.PI / 2;
      group.add(token);

      // Glowing Rim Ring
      const ringGeo = new THREE.TorusGeometry(1.65, 0.06, 12, 32);
      const ringMat = new THREE.MeshBasicMaterial({
        color: item.border,
        transparent: true,
        opacity: 0.85,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      group.add(ring);

      scene.add(group);
      floatingBadges.push(group);
    });

    // 5. Starfield / Particle Constellation
    const particleCount = 450;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 60;
      positions[i + 1] = (Math.random() - 0.5) * 50;
      positions[i + 2] = (Math.random() - 0.5) * 40;

      // Cyan / Electric Blue / White palette
      const r = Math.random();
      if (r < 0.4) {
        colors[i] = 0.22; colors[i + 1] = 0.74; colors[i + 2] = 0.97; // Cyan
      } else if (r < 0.7) {
        colors[i] = 0.54; colors[i + 1] = 0.36; colors[i + 2] = 0.96; // Purple
      } else {
        colors[i] = 0.9; colors[i + 1] = 0.95; colors[i + 2] = 1.0; // Starlight
      }
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.16,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
    });
    const starField = new THREE.Points(particleGeo, particleMat);
    scene.add(starField);

    // 6. Mouse parallax interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / height) * 2 - 1);
      mouseX = x * 2.5;
      mouseY = y * 2.5;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // 7. Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth camera interpolation
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;
      camera.position.x = targetX * 1.5;
      camera.position.y = targetY * 1.5;
      camera.lookAt(0, 0, 0);

      // Rotate central sphere
      centralSphere.rotation.x = elapsedTime * 0.1;
      centralSphere.rotation.y = elapsedTime * 0.15;
      innerCore.rotation.y = -elapsedTime * 0.2;

      // Floating badges realistic sine wave & gentle rotation
      floatingBadges.forEach((badge, idx) => {
        const theme = universityThemes[idx];
        const offset = idx * 1.2;
        badge.position.y = theme.pos[1] + Math.sin(elapsedTime * 1.2 + offset) * 0.6;
        badge.position.x = theme.pos[0] + Math.cos(elapsedTime * 0.9 + offset) * 0.3;
        badge.rotation.y += theme.rotSpeed;
        badge.rotation.x = Math.sin(elapsedTime * 0.7 + idx) * 0.2;
      });

      // Gentle Starfield drift
      starField.rotation.y = elapsedTime * 0.02;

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

    // Cleanup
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
