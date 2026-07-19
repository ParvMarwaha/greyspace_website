import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const FluidMesh = () => {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      u_time: { value: 0 },
      u_mouse: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  useFrame((state) => {
    if (materialRef.current) {
      // Dramatically slow down the background shader animation
      materialRef.current.uniforms.u_time.value = state.clock.elapsedTime * 0.15;
      
      // Calculate target pointer position (normalized to 0 to 1)
      const targetX = state.pointer.x * 0.5 + 0.5;
      const targetY = state.pointer.y * 0.5 + 0.5;
      
      // Fluidly lerp the current uniform towards the target
      // A factor of 0.02 creates a very slow, smooth trailing effect
      materialRef.current.uniforms.u_mouse.value.x += (targetX - materialRef.current.uniforms.u_mouse.value.x) * 0.02;
      materialRef.current.uniforms.u_mouse.value.y += (targetY - materialRef.current.uniforms.u_mouse.value.y) * 0.02;
    }
  });

  const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
  `;

  const fragmentShader = `
uniform float u_time;
uniform vec2 u_mouse;
varying vec2 vUv;

// Basic noise function
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1; i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m ; m = m*m ;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  // Cursor distortion calculation
  vec2 dist = vUv - u_mouse;
  
  // Lower multiplier = much wider interaction radius
  float force = exp(-dot(dist, dist) * 2.5); 
  
  // Distort UVs significantly more by pushing them away from the cursor (directional)
  vec2 distortedUv = vUv - (dist * force * 0.8);
  
  // Add noise to the distorted UVs
  float noise = snoise(distortedUv * 3.0 + u_time * 0.2);
  
  // Vibrant Monopo-style Color Palette
  vec3 color1 = vec3(0.02, 0.02, 0.05); // Dark base
  vec3 color2 = vec3(1.0, 0.0, 0.933);  // Hot pink exact match from SVG (#FF00EE)
  vec3 color3 = vec3(0.4, 0.1, 0.8);    // Deep purple
  
  // Mix colors based on noise and coordinates
  vec3 finalColor = mix(color1, color2, noise + distortedUv.y);
  finalColor = mix(finalColor, color3, sin(distortedUv.x * 5.0 + u_time) * 0.5 + 0.5);
  
  // Add a very soft vignette for depth
  float vignette = smoothstep(1.5, 0.2, length(vUv - 0.5));
  finalColor *= vignette;
  
  gl_FragColor = vec4(finalColor, 1.0);
}
  `;

  return (
    <mesh>
      <planeGeometry args={[viewport.width, viewport.height]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
};

export default function HeroGradient() {
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'absolute', top: 0, left: 0 }}>
      <Canvas>
        <FluidMesh />
      </Canvas>
    </div>
  );
}
