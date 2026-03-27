import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { 
  Environment,
  MeshTransmissionMaterial,
  BakeShadows,
  Preload
} from '@react-three/drei';
import * as THREE from 'three';

// Ultra-fast Particle Cloud (Using Points for 100% GPU efficiency)
const ParticleCloud = ({ count = 400 }) => {
    const pointsRef = useRef();
    const { p } = useMemo(() => {
        const p = new Float32Array(count * 3);
        // const s = new Float32Array(count);
        for (let j = 0; j < count; j++) {
            p[j * 3] = (Math.random() - 0.5) * 35;
            p[j * 3 + 1] = (Math.random() - 0.5) * 35;
            p[j * 3 + 2] = (Math.random() - 0.5) * 35;
            // s[j] = 0.02 + Math.random() * 0.1;
        }
        return { p };
    }, [count]);

    useFrame((state) => {
        pointsRef.current.rotation.y += 0.0003;
        pointsRef.current.rotation.z += 0.0001;
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={p.length / 3} array={p} itemSize={3} />
            </bufferGeometry>
            <pointsMaterial size={0.06} color="#006aff" transparent opacity={0.2} sizeAttenuation />
        </points>
    );
};

// Optimized Laboratory Core
const CoreArtifact = () => {
    const coreRef = useRef();
    const shellRef = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        coreRef.current.rotation.y = t * 0.1;
        coreRef.current.rotation.x = t * 0.05;
        shellRef.current.rotation.y = -t * 0.07;
        shellRef.current.scale.setScalar(1.2 + Math.sin(t * 0.5) * 0.05);
    });

    return (
        <group scale={1.8}>
            {/* The Internal Light - No expensive transmission here */}
            <mesh ref={coreRef}>
                <dodecahedronGeometry args={[0.9, 0]} />
                <meshStandardMaterial 
                    color="#006aff" 
                    emissive="#006aff" 
                    emissiveIntensity={4} 
                    wireframe 
                />
            </mesh>
            
            {/* Glass Shell - Optimized 2-Sample Transmission */}
            <mesh ref={shellRef}>
                <dodecahedronGeometry args={[1.3, 0]} />
                <MeshTransmissionMaterial 
                    samples={2} 
                    thickness={0.1} 
                    chromaticAberration={0.02} 
                    anisotropy={0} 
                    distortion={0} 
                    color="#def" 
                    transparent 
                    opacity={0.15}
                    metalness={0.1}
                    roughness={0}
                />
            </mesh>
        </group>
    );
};

const CameraRig = () => {
    const { camera, mouse } = useThree();
    useFrame(() => {
        const scroll = window.scrollY;
        camera.position.z = THREE.MathUtils.lerp(camera.position.z, 7 + scroll * 0.001, 0.05);
        camera.position.y = THREE.MathUtils.lerp(camera.position.y, -scroll * 0.0012 + mouse.y * 0.15, 0.05);
        camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouse.x * 0.15, 0.05);
        camera.lookAt(0, -scroll * 0.0012, 0);
    });
    return null;
};

const Scene3D = () => {
    return (
        <Canvas 
            dpr={1} // Force 1x pixel ratio for extreme performance (retina is 2x, kills GPU)
            camera={{ position: [0, 0, 7], fov: 40 }}
            gl={{ 
              antialias: false, 
              powerPreference: "high-performance",
              stencil: false,
              alpha: true,
              depth: true
            }}
            style={{ pointerEvents: 'none' }}
        >
            <Suspense fallback={null}>
                <Environment preset="night" />
                <ambientLight intensity={0.1} />
                <pointLight position={[5, 5, 5]} intensity={2} color="#006aff" />
                
                <CoreArtifact />
                <ParticleCloud count={400} />
                <CameraRig />
                <fog attach="fog" args={['#000', 5, 15]} />
                
                <Preload all />
                <BakeShadows />
            </Suspense>
        </Canvas>
    );
};

export default Scene3D;
