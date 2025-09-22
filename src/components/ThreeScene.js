import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

// 3D Scene Component using vanilla Three.js
function ThreeScene({ containerId, animationType = 'hero' }) {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const animationIdRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, mountRef.current.clientWidth / mountRef.current.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.setClearColor(0x000000, 0);
    mountRef.current.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    scene.add(directionalLight);

    // Create animated objects based on type
    const objects = [];
    
    if (animationType === 'hero') {
      // Truck
      const truckGroup = new THREE.Group();
      const truckBody = new THREE.Mesh(
        new THREE.BoxGeometry(2, 1, 0.8),
        new THREE.MeshStandardMaterial({ color: 0xff6f3c })
      );
      const truckCab = new THREE.Mesh(
        new THREE.BoxGeometry(1.2, 0.8, 0.8),
        new THREE.MeshStandardMaterial({ color: 0x0b1d51 })
      );
      truckCab.position.x = -1.5;
      truckGroup.add(truckBody);
      truckGroup.add(truckCab);
      truckGroup.position.set(-3, -1, 0);
      scene.add(truckGroup);
      objects.push({ mesh: truckGroup, type: 'truck' });

      // Ship
      const shipGroup = new THREE.Group();
      const shipHull = new THREE.Mesh(
        new THREE.CylinderGeometry(0.5, 0.8, 3),
        new THREE.MeshStandardMaterial({ color: 0x00cfc1 })
      );
      shipHull.rotation.z = Math.PI / 2;
      const shipSuperstructure = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 1.5, 0.3),
        new THREE.MeshStandardMaterial({ color: 0x0b1d51 })
      );
      shipSuperstructure.position.y = 0.5;
      shipGroup.add(shipHull);
      shipGroup.add(shipSuperstructure);
      shipGroup.position.set(0, -2, 0);
      scene.add(shipGroup);
      objects.push({ mesh: shipGroup, type: 'ship' });

      // Plane
      const planeGroup = new THREE.Group();
      const planeFuselage = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.15, 2),
        new THREE.MeshStandardMaterial({ color: 0xffffff })
      );
      planeFuselage.rotation.z = Math.PI / 2;
      const planeWing = new THREE.Mesh(
        new THREE.BoxGeometry(2, 0.1, 0.5),
        new THREE.MeshStandardMaterial({ color: 0xff6f3c })
      );
      planeGroup.add(planeFuselage);
      planeGroup.add(planeWing);
      planeGroup.position.set(3, 2, 0);
      scene.add(planeGroup);
      objects.push({ mesh: planeGroup, type: 'plane' });
    } else if (animationType === 'about') {
      // Simple geometric shapes for about section
      const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(1),
        new THREE.MeshStandardMaterial({ color: 0x0b1d51 })
      );
      sphere.position.set(-1.5, 0, 0);
      scene.add(sphere);
      objects.push({ mesh: sphere, type: 'sphere' });

      const box = new THREE.Mesh(
        new THREE.BoxGeometry(1, 1, 1),
        new THREE.MeshStandardMaterial({ color: 0xff6f3c })
      );
      box.position.set(1.5, 0, 0);
      scene.add(box);
      objects.push({ mesh: box, type: 'box' });

      const cylinder = new THREE.Mesh(
        new THREE.CylinderGeometry(0.5, 0.5, 2),
        new THREE.MeshStandardMaterial({ color: 0x00cfc1 })
      );
      cylinder.position.set(0, -1.5, 0);
      scene.add(cylinder);
      objects.push({ mesh: cylinder, type: 'cylinder' });
    }

    camera.position.z = 8;

    // Animation loop
    let startTime = Date.now();
    const animate = () => {
      const elapsed = (Date.now() - startTime) * 0.001;

      objects.forEach(({ mesh, type }) => {
        switch (type) {
          case 'truck':
            mesh.position.x = -3 + Math.sin(elapsed * 0.5) * 2;
            break;
          case 'ship':
            mesh.position.z = Math.cos(elapsed * 0.4) * 1.5;
            break;
          case 'plane':
            mesh.position.y = 2 + Math.sin(elapsed * 0.6) * 0.5;
            break;
          case 'sphere':
            mesh.rotation.x = elapsed * 0.5;
            mesh.rotation.y = elapsed * 0.3;
            break;
          case 'box':
            mesh.rotation.x = elapsed * 0.4;
            mesh.rotation.z = elapsed * 0.6;
            break;
          case 'cylinder':
            mesh.rotation.y = elapsed * 0.7;
            break;
        }
      });

      // Gentle scene rotation for hero
      if (animationType === 'hero') {
        scene.rotation.y = Math.sin(elapsed * 0.3) * 0.1;
      }

      renderer.render(scene, camera);
      animationIdRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      if (mountRef.current) {
        camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
      }
    };

    window.addEventListener('resize', handleResize);

    // Store refs for cleanup
    sceneRef.current = scene;
    rendererRef.current = renderer;

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [animationType]);

  return <div ref={mountRef} className="w-full h-full" />;
}

export default ThreeScene;
