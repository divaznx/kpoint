"use client";

import React, { useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

// Aurora-like flowing background
export const AuroraBackground = () => {
  const { scene } = useThree();
  
  useEffect(() => {
    const geometry = new THREE.PlaneGeometry(800, 800);
    const material = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) }
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform vec2 resolution;
        varying vec2 vUv;
        
        // Simplex noise
        vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
        vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
        vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }
        
        float snoise(vec2 v) {
          const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                             -0.577350269189626, 0.024390243902439);
          vec2 i  = floor(v + dot(v, C.yy) );
          vec2 x0 = v -   i + dot(i, C.xx);
          vec2 i1;
          i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
          vec4 x12 = x0.xyxy + C.xxzz;
          x12.xy -= i1;
          i = mod289(i);
          vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
            + i.x + vec3(0.0, i1.x, 1.0 ));
          vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
          m = m*m ;
          m = m*m ;
          vec3 x = 2.0 * fract(p * C.www) - 1.0;
          vec3 h = abs(x) - 0.5;
          vec3 ox = floor(x + 0.5);
          vec3 a0 = x - ox;
          m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
          vec3 g;
          g.x  = a0.x  * x0.x  + h.x  * x0.y;
          g.yz = a0.yz * x12.xz + h.yz * x12.yw;
          return 130.0 * dot(m, g);
        }
        
        void main() {
          vec2 uv = vUv;
          
          // Create flowing aurora-like patterns
          float flow1 = snoise(vec2(uv.x * 2.0 + time * 0.05, uv.y * 0.5 + time * 0.02));
          float flow2 = snoise(vec2(uv.x * 1.5 + time * 0.04, uv.y * 0.8 + time * 0.015));
          float flow3 = snoise(vec2(uv.x * 3.0 + time * 0.06, uv.y * 0.3 + time * 0.03));
          
          // Create streaky patterns like in the image
          float streaks = sin((uv.x + flow1 * 0.3) * 8.0 + time * 0.1) * 0.5 + 0.5;
          streaks *= sin((uv.y + flow2 * 0.2) * 12.0 + time * 0.07) * 0.5 + 0.5;
          
          // Combine flows for aurora effect
          float aurora = (flow1 + flow2 + flow3) * 0.33 + 0.5;
          aurora = pow(aurora, 2.0);
          
          // Aurora colors - calmer orange, green, cream for psychology theme
          vec3 darkGreen = vec3(0.08, 0.15, 0.10); // Deep forest green
          vec3 sageGreen = vec3(0.48, 0.62, 0.54); // Sage green
          vec3 softOrange = vec3(0.90, 0.60, 0.40); // Soft orange
          vec3 brightOrange = vec3(0.95, 0.70, 0.45); // Warm bright orange
          vec3 cream = vec3(0.98, 0.96, 0.92); // Creamy white
          
          // Create flowing color transitions
          vec3 color = cream; // Base color
          
          // Add sage flows
          float sageFlow = smoothstep(0.3, 0.7, aurora + streaks * 0.3);
          color = mix(color, sageGreen, sageFlow * 0.4);
          
          // Add soft orange highlights
          float orangeFlow = smoothstep(0.6, 0.9, aurora + flow1 * 0.4);
          color = mix(color, softOrange, orangeFlow * 0.5);
          
          // Add brighter orange streaks
          float brightFlow = smoothstep(0.8, 1.0, streaks + aurora * 0.5);
          color = mix(color, brightOrange, brightFlow * 0.6);
          
          // Add subtle green accents
          float greenFlow = smoothstep(0.7, 0.95, flow3 + streaks * 0.2);
          color = mix(color, darkGreen, greenFlow * 0.2);
          
          // Add subtle noise texture
          float noise = snoise(uv * 100.0) * 0.01;
          color += noise;
          
          gl_FragColor = vec4(color, 1.0);
        }
      `,
      side: THREE.DoubleSide
    });
    
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.z = -50;
    scene.add(mesh);
    
    let animationFrameId: number;
    const animate = () => {
      material.uniforms.time.value += 0.01;
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();
    
    return () => {
      cancelAnimationFrame(animationFrameId);
      scene.remove(mesh);
      geometry.dispose();
      material.dispose();
    };
  }, [scene]);
  
  return null;
};

// Camera Controller
export const CameraController = () => {
  const { camera } = useThree();
  
  useFrame((state) => {
    const time = state.clock.elapsedTime;
    camera.position.x = Math.sin(time * 0.05) * 3;
    camera.position.y = Math.cos(time * 0.07) * 2;
    camera.position.z = 30;
    camera.lookAt(0, 0, -30);
  });
  
  return null;
};

// Main Hero Component
export const Component = () => {
  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-20 pb-12 overflow-hidden text-center w-full">
      <div className="absolute inset-0 z-[-1] pointer-events-none opacity-60">
        <Canvas
          camera={{ position: [0, 0, 30], fov: 75 }}
          gl={{ 
            antialias: true, 
            alpha: false,
            powerPreference: "high-performance"
          }}
        >
          <AuroraBackground />
          <CameraController />
          
          {/* Subtle lighting to enhance the aurora effect */}
          <ambientLight intensity={0.9} />
          <pointLight 
            position={[20, 20, 10]} 
            intensity={0.6} 
            color="#FFB347" // Soft orange
            distance={100}
            decay={2}
          />
          <pointLight 
            position={[-20, -10, 5]} 
            intensity={0.4} 
            color="#7C9E8A" // Sage green
            distance={80}
            decay={2}
          />
        </Canvas>
      </div>
      
      {/* Content wrapper with tailwind instead of raw CSS classes */}
      <div className="z-10 max-w-4xl mx-auto flex flex-col items-center">
        <h1 className="font-playfair text-5xl md:text-7xl font-bold text-charcoal mb-6 leading-tight animate-aurora-glow">
          <span className="text-sage">Aurora</span> Flow
          <br />
          Digital Experience
        </h1>
        <p className="text-lg md:text-xl text-charcoal/80 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Experience the mesmerizing beauty of digital aurora with flowing 
          patterns and sparkling particles that dance across your screen.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-sage text-white px-8 py-4 rounded-full font-medium shadow-lg hover:bg-[#6a8c78] hover:shadow-xl transition-all transform hover:-translate-y-1">
            Explore
          </button>
          <button className="bg-white/80 backdrop-blur-sm text-charcoal px-8 py-4 rounded-full font-medium shadow-sm hover:bg-white transition-all border border-transparent hover:border-cream">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};
