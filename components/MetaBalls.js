"use client";
import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform vec2 u_resolution;
  varying vec2 vUv;

  // Smooth minimum for the gooey effect
  float smin(float a, float b, float k) {
      float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
      return mix(b, a, h) - k * h * (1.0 - h);
  }

  // Distance field for a sphere
  float sdSphere(vec3 p, float radius) { 
      return length(p) - radius; 
  }

  // 3D Scene mapping
  float map(vec3 p) {
      float mainOrb = sdSphere(p, 1.0); // Big center orb
      
      // Smaller orb following mouse
      vec3 mousePos = vec3(u_mouse.x * 2.0, u_mouse.y * 2.0, 0.0);
      
      // Add slight floating breathing effect
      mousePos.x += sin(u_time * 1.5) * 0.1;
      mousePos.y += cos(u_time * 1.2) * 0.1;
      
      float smallOrb = sdSphere(p - mousePos, 0.5);
      
      return smin(mainOrb, smallOrb, 0.8); // Blend them
  }

  void main() {
      // Normalize coordinates
      vec2 uv = (vUv - 0.5) * 2.0;
      uv.x *= u_resolution.x / u_resolution.y;

      // Raymarching setup
      vec3 ro = vec3(0.0, 0.0, 3.0); // Ray origin (camera)
      vec3 rd = normalize(vec3(uv, -1.0)); // Ray direction

      float t = 0.0;
      for(int i = 0; i < 80; i++) {
          vec3 p = ro + rd * t;
          float d = map(p);
          if(d < 0.001 || t > 10.0) break;
          t += d;
      }

      // Base background color (matches your #0e0e0e panel)
      vec3 color = vec3(0.055, 0.055, 0.055); 

      // If we hit the blob
      if(t < 10.0) {
          vec3 p = ro + rd * t;
          
          // Calculate surface normals for lighting
          vec2 e = vec2(0.01, 0.0);
          vec3 n = normalize(vec3(
              map(p + e.xyy) - map(p - e.xyy),
              map(p + e.yxy) - map(p - e.yxy),
              map(p + e.yyx) - map(p - e.yyx)
          ));
          
          // Basic glossy black lighting setup
          vec3 lightDir = normalize(vec3(1.0, 2.0, 1.0));
          float diffuse = max(dot(n, lightDir), 0.0);
          
          // Add a sharp specular highlight (the glossy reflection)
          vec3 viewDir = normalize(ro - p);
          vec3 reflectDir = reflect(-lightDir, n);
          float specular = pow(max(dot(viewDir, reflectDir), 0.0), 32.0);

          color = vec3(0.02) + (vec3(0.1) * diffuse) + (vec3(0.6) * specular);
      }

      gl_FragColor = vec4(color, 1.0);
  }
`;

const ShaderPlane = () => {
  const materialRef = useRef();
  const { size } = useThree();

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.u_time.value = state.clock.elapsedTime;
      // React Three Fiber's pointer is already normalized between -1 and 1
      materialRef.current.uniforms.u_mouse.value.x = state.pointer.x;
      materialRef.current.uniforms.u_mouse.value.y = state.pointer.y;
      
      // Update resolution on resize
      materialRef.current.uniforms.u_resolution.value.set(size.width, size.height);
    }
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          u_time: { value: 0 },
          u_mouse: { value: new THREE.Vector2(0, 0) },
          u_resolution: { value: new THREE.Vector2(1, 1) },
        }}
      />
    </mesh>
  );
};

export default function MetaballsScene() {
  return (
    // Orthographic camera works best for full-screen 2D plane shaders
    <Canvas orthographic camera={{ position: [0, 0, 1], zoom: 1 }}>
      <ShaderPlane />
    </Canvas>
  );
}