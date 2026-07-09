"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, useGLTF } from "@react-three/drei";

/** Real 3D stage — used only when /models/porsche-911.glb is provided. */
function CarModel() {
  const { scene } = useGLTF("models/porsche-911.glb");
  return <primitive object={scene} scale={1} />;
}

export default function ThreeStage() {
  return (
    <Canvas
      className="absolute inset-0"
      camera={{ position: [4, 1.4, 5], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[5, 8, 3]} intensity={1.4} color="#bcd9ff" />
      <directionalLight position={[-6, 3, -4]} intensity={0.8} color="#57b1ff" />
      <CarModel />
      <OrbitControls enableZoom={false} enablePan={false} />
      <Environment preset="night" />
    </Canvas>
  );
}
