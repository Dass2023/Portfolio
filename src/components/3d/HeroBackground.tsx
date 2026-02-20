"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Float, Stars, TorusKnot } from "@react-three/drei";
import * as THREE from "three";

function ParticleField() {
    const ref = useRef<any>(null);
    const [sphere] = useState(() => {
        const temp = new Float32Array(5000 * 3);
        for (let i = 0; i < 5000; i++) {
            const r = 30 * Math.cbrt(Math.random());
            const theta = Math.random() * 2 * Math.PI;
            const phi = Math.acos(2 * Math.random() - 1);

            const x = r * Math.sin(phi) * Math.cos(theta);
            const y = r * Math.sin(phi) * Math.sin(theta);
            const z = r * Math.cos(phi);

            temp[i * 3] = x;
            temp[i * 3 + 1] = y;
            temp[i * 3 + 2] = z;
        }
        return temp;
    });

    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.x -= delta / 15;
            ref.current.rotation.y -= delta / 20;
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
                <PointMaterial
                    transparent
                    color="#00f0ff"
                    size={0.08}
                    sizeAttenuation={true}
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                />
            </Points>
        </group>
    );
}

function FloatingGeometry() {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            const t = state.clock.getElapsedTime();
            meshRef.current.rotation.x = Math.cos(t / 4) / 2;
            meshRef.current.rotation.y = Math.sin(t / 4) / 2;
            meshRef.current.rotation.z = Math.sin(t / 1.5) / 2;
            meshRef.current.position.y = Math.sin(t / 1.5) / 10;
        }
    });

    return (
        <group>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
                {/* Central "Core" Object */}
                <TorusKnot ref={meshRef} args={[9, 3, 200, 20]} position={[0, 0, -25]} rotation={[0, 0, 0]}>
                    <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.07} />
                </TorusKnot>
            </Float>

            {/* Secondary Elements */}
            <Float speed={4} rotationIntensity={1} floatIntensity={2}>
                <mesh position={[15, -5, -20]}>
                    <icosahedronGeometry args={[2, 0]} />
                    <meshBasicMaterial color="#7000ff" wireframe transparent opacity={0.3} />
                </mesh>
            </Float>

            <Float speed={3} rotationIntensity={1.5} floatIntensity={2}>
                <mesh position={[-15, 10, -30]}>
                    <octahedronGeometry args={[3, 0]} />
                    <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.2} />
                </mesh>
            </Float>
        </group>
    );
}

export default function HeroBackground() {
    return (
        <div className="absolute inset-0 -z-10 bg-black">
            <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
                <fog attach="fog" args={["#000000", 10, 50]} />

                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                <ParticleField />
                <FloatingGeometry />

            </Canvas>
            {/* Overlay gradient for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/80 pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)] pointer-events-none" />
        </div>
    );
}
