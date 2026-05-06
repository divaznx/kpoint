"use client";

import { Canvas } from "@react-three/fiber";
import { AuroraBackground, CameraController } from "@/components/ui/aurora-flow";

export default function AuroraFullscreen() {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none opacity-70">
      <Canvas
        camera={{ position: [0, 0, 30], fov: 75 }}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: "high-performance"
        }}
      >
        <AuroraBackground />
        <CameraController />
        <ambientLight intensity={0.9} />
        <pointLight 
          position={[20, 20, 10]} 
          intensity={0.6} 
          color="#FFB347"
          distance={100}
          decay={2}
        />
        <pointLight 
          position={[-20, -10, 5]} 
          intensity={0.4} 
          color="#7C9E8A"
          distance={80}
          decay={2}
        />
      </Canvas>
    </div>
  );
}
