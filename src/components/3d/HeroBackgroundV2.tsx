"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";

// Generate a Soft Circle Texture for "Star" look
function getStarTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // Draw Gradient Circle
    const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.2, 'rgba(255,255,255,0.8)');
    gradient.addColorStop(0.5, 'rgba(255,255,255,0.2)');
    gradient.addColorStop(1, 'rgba(0,0,0,0)');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 32, 32);

    const texture = new THREE.CanvasTexture(canvas);
    return texture;
}

function GalaxySpiral() {
    const pointsRef = useRef<THREE.Points>(null);
    const starTexture = useMemo(() => {
        if (typeof document !== 'undefined') return getStarTexture();
        return null; // Return null if document is not defined (e.g., during SSR)
    }, []);

    // Generate Galaxy Particles
    const particles = useMemo(() => {
        const count = 3000; // Reduced density by 40% for performance
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        const sizes = new Float32Array(count);

        // "World Class" Palette: Interstellar
        const coreColor = new THREE.Color("#e0f2fe");   // Bright White-Blue Core
        const innerColor = new THREE.Color("#0ea5e9");  // Electric Cyan
        const outerColor = new THREE.Color("#4338ca");  // Deep Indigo/Void

        for (let i = 0; i < count; i++) {
            const i3 = i * 3;
            const radius = Math.random() * 9 + 1; // 1 to 10

            // 3 Spiral Arms with random scatter
            const spinAngle = radius * 0.8;
            const branchAngle = (i % 3) * ((Math.PI * 2) / 3);

            const randomX = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.5 * radius;
            const randomY = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.2 * radius; // Flatter galaxy
            const randomZ = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.5 * radius;

            positions[i3] = Math.cos(branchAngle + spinAngle) * radius + randomX;
            positions[i3 + 1] = randomY;
            positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ;

            // Sophisticated Color Mixing
            const mixedColor = coreColor.clone();
            if (radius < 3) {
                mixedColor.lerp(innerColor, radius / 3);
            } else {
                mixedColor.copy(innerColor).lerp(outerColor, (radius - 3) / 7);
            }

            colors[i3] = mixedColor.r;
            colors[i3 + 1] = mixedColor.g;
            colors[i3 + 2] = mixedColor.b;
        }
        return { positions, colors };
    }, []);

    useFrame((state) => {
        if (!pointsRef.current) return;

        // Rotate the entire galaxy
        pointsRef.current.rotation.y += 0.001;

        // Gentle tilt based on mouse
        const mouseX = (state.pointer.x * state.viewport.width) / 2;
        const mouseY = (state.pointer.y * state.viewport.height) / 2;

        pointsRef.current.rotation.x = mouseY * 0.0002;
        pointsRef.current.rotation.z = mouseX * 0.0002;
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={particles.positions.length / 3}
                    args={[particles.positions, 3]}
                />
                <bufferAttribute
                    attach="attributes-color"
                    count={particles.colors.length / 3}
                    args={[particles.colors, 3]}
                />
            </bufferGeometry>
            {/* START: Using Texture map for 'Round Star' look */}
            <pointsMaterial
                size={0.2}
                map={starTexture || undefined}
                sizeAttenuation={true}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                vertexColors={true}
                transparent={true}
                opacity={0.6}
            />
            {/* END: Texture map */}
        </points>
    );
}

// Generate a "Cloud/Glow" texture for the Core and Nebulas
function getGlowTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 128; // Higher res for glow
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');       // Hot Center
    gradient.addColorStop(0.2, 'rgba(0, 255, 255, 0.4)');    // Cyan halo
    gradient.addColorStop(0.5, 'rgba(56, 189, 248, 0.1)'); // Light Blue falloff
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);

    return new THREE.CanvasTexture(canvas);
}

function GlowingCore() {
    const texture = useMemo(() => {
        if (typeof document !== 'undefined') return getGlowTexture();
        return null; // Return null if document is not defined (e.g., during SSR)
    }, []);

    useFrame((state) => {
        // Pulse the core
        const time = state.clock.getElapsedTime();
        const scale = 5 + Math.sin(time * 0.8) * 0.5;
        if (state.scene.getObjectByName("galaxy-core")) {
            const core = state.scene.getObjectByName("galaxy-core");
            if (core) core.scale.set(scale, scale, scale);
        }
    });

    return (
        <sprite name="galaxy-core" scale={[5, 5, 1]}>
            <spriteMaterial
                map={texture || undefined}
                color="#0ea5e9"
                transparent
                opacity={0.8}
                blending={THREE.AdditiveBlending}
            />
        </sprite>
    );
}

function NebulaClouds() {
    const texture = useMemo(() => {
        if (typeof document !== 'undefined') return getGlowTexture();
        return null;
    }, []);

    // Create 3-4 glowing "clouds" around the center
    const clouds = useMemo(() => {
        return [
            { pos: [8, 2, -5], color: "#4338ca", scale: 8, speed: 0.1 },  // Indigo Right
            { pos: [-8, -2, -2], color: "#a855f7", scale: 7, speed: 0.15 }, // Purple Left
            { pos: [0, 6, -5], color: "#3b82f6", scale: 9, speed: 0.08 },   // Blue Top
        ];
    }, []);

    return (
        <group>
            {clouds.map((cloud, i) => (
                <sprite key={i} position={cloud.pos as any} scale={[cloud.scale, cloud.scale, 1]}>
                    <spriteMaterial
                        map={texture || undefined}
                        color={cloud.color}
                        transparent
                        opacity={0.15} // Subtle gas effect
                        blending={THREE.AdditiveBlending}
                    />
                </sprite>
            ))}
        </group>
    );
}

function SceneSetup() {
    const { scene } = useThree();
    useMemo(() => {
        scene.fog = new THREE.FogExp2("#000000", 0.015); // Lighter fog for more visibility
    }, [scene]);
    return null;
}

export default function HeroBackgroundV2() {
    return (
        <div className="absolute inset-0 -z-10 bg-black">
            <Canvas camera={{ position: [0, 4, 14], fov: 60 }}>
                <SceneSetup />
                <Stars radius={60} depth={50} count={3000} factor={4} saturation={1} fade speed={1} />
                <GalaxySpiral />
                <GlowingCore />
                <NebulaClouds />
            </Canvas>
            {/* Overlay for text readability - Adjusted for "Creative Lighting" */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/80 pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,rgba(0,0,0,0.8)_100%)] pointer-events-none" />
        </div>
    );
}
