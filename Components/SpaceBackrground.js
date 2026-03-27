import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

export default function SpaceBackground() {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    mountRef.current.appendChild(renderer.domElement);
    
    sceneRef.current = scene;
    rendererRef.current = renderer;

    // Create stars
    const starsGeometry = new THREE.BufferGeometry();
    const starsMaterial = new THREE.PointsMaterial({
      color: 0xFFFFFF,
      size: 1.5,
      transparent: true,
      opacity: 0.8
    });

    const starsVertices = [];
    for (let i = 0; i < 2000; i++) {
      starsVertices.push(
        (Math.random() - 0.5) * 2000,
        (Math.random() - 0.5) * 2000,
        (Math.random() - 0.5) * 2000
      );
    }

    starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starsVertices, 3));
    const stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);

    // Create planets
    const planets = [];
    
    // Saturn-like planet
    const saturnGeometry = new THREE.SphereGeometry(15, 32, 32);
    const saturnMaterial = new THREE.MeshBasicMaterial({ 
      color: 0xFFA500,
      transparent: true,
      opacity: 0.6
    });
    const saturn = new THREE.Mesh(saturnGeometry, saturnMaterial);
    saturn.position.set(200, -100, -300);
    
    // Saturn rings
    const ringGeometry = new THREE.RingGeometry(20, 35, 64);
    const ringMaterial = new THREE.MeshBasicMaterial({ 
      color: 0xFFD700,
      transparent: true,
      opacity: 0.3,
      side: THREE.DoubleSide
    });
    const rings = new THREE.Mesh(ringGeometry, ringMaterial);
    rings.position.copy(saturn.position);
    rings.rotation.x = Math.PI / 2;
    
    scene.add(saturn);
    scene.add(rings);
    planets.push({ mesh: saturn, rings, speed: 0.001 });

    // Create floating astronaut
    const astronautGeometry = new THREE.CapsuleGeometry(2, 8, 4, 8);
    const astronautMaterial = new THREE.MeshBasicMaterial({ 
      color: 0xCCCCCC,
      transparent: true,
      opacity: 0.7
    });
    const astronaut = new THREE.Mesh(astronautGeometry, astronautMaterial);
    astronaut.position.set(-150, 50, -200);
    scene.add(astronaut);

    // Create floating rockets
    const rockets = [];
    for (let i = 0; i < 3; i++) {
      const rocketGeometry = new THREE.ConeGeometry(1, 8, 8);
      const rocketMaterial = new THREE.MeshBasicMaterial({ 
        color: 0x00FFFF,
        transparent: true,
        opacity: 0.5
      });
      const rocket = new THREE.Mesh(rocketGeometry, rocketMaterial);
      rocket.position.set(
        (Math.random() - 0.5) * 400,
        (Math.random() - 0.5) * 200,
        (Math.random() - 0.5) * 400
      );
      scene.add(rocket);
      rockets.push({ mesh: rocket, velocity: new THREE.Vector3((Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.3, 0) });
    }

    camera.position.z = 100;

    // Animation loop
    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);

      // Rotate stars
      stars.rotation.y += 0.0002;
      stars.rotation.x += 0.0001;

      // Animate planets
      planets.forEach(planet => {
        planet.mesh.rotation.y += planet.speed;
        planet.rings.rotation.z += planet.speed * 0.5;
        planet.mesh.position.x += Math.sin(Date.now() * 0.0001) * 0.1;
        planet.mesh.position.y += Math.cos(Date.now() * 0.0001) * 0.05;
        planet.rings.position.copy(planet.mesh.position);
      });

      // Animate astronaut
      astronaut.rotation.y += 0.01;
      astronaut.position.y += Math.sin(Date.now() * 0.001) * 0.02;
      astronaut.position.x += Math.cos(Date.now() * 0.0008) * 0.01;

      // Animate rockets
      rockets.forEach(rocket => {
        rocket.mesh.position.add(rocket.velocity);
        rocket.mesh.rotation.z += 0.02;
        
        // Reset position if too far
        if (rocket.mesh.position.length() > 300) {
          rocket.mesh.position.set(
            (Math.random() - 0.5) * 400,
            (Math.random() - 0.5) * 200,
            (Math.random() - 0.5) * 400
          );
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      if (!rendererRef.current) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      rendererRef.current.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
      if (mountRef.current && rendererRef.current) {
        mountRef.current.removeChild(rendererRef.current.domElement);
      }
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      className="fixed inset-0 -z-10"
      style={{ 
        background: 'radial-gradient(ellipse at center, #1a1a2e 0%, #16213e 35%, #0f0f23 100%)'
      }}
    />
  );
}