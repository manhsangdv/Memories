// src/components/Scene/Particles.jsx
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Vertex Shader: Quản lý kích thước và vị trí của hạt trong không gian 3D
const vertexShader = `
  uniform float uTime;
  attribute float size;
  varying vec3 vColor;
  void main() {
    vColor = color;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    // Kích thước hạt thay đổi theo phối cảnh (xa thì nhỏ lại)
    gl_PointSize = size * (30.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

// Fragment Shader: Quản lý màu sắc và hình dáng của từng hạt
const fragmentShader = `
  varying vec3 vColor;
  void main() {
    // Tạo hình tròn mềm (soft circle) thay vì hình vuông mặc định
    float strength = distance(gl_PointCoord, vec2(0.5));
    strength = 1.0 - strength;
    strength = pow(strength, 3.0); // Tạo độ glow mượt mà
    
    vec3 finalColor = mix(vec3(0.0), vColor, strength);
    gl_FragColor = vec4(finalColor, strength); // Kèm Alpha để trong suốt
  }
`;

export default function Particles({ count = 2000 }) {
  const pointsRef = useRef();

  // Khởi tạo vị trí, màu sắc và kích thước ngẫu nhiên cho các hạt
  const [positions, colors, sizes] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const color = new THREE.Color();

    for (let i = 0; i < count; i++) {
      // Rải rác các hạt trong một vùng không gian hình cầu rộng
      const r = 40 * Math.cbrt(Math.random());
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      // Tạo màu thiên hướng xanh vũ trụ - trắng sáng
      color.setHSL(Math.random() * 0.1 + 0.6, 0.8, Math.random() * 0.5 + 0.5);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      sizes[i] = Math.random() * 1.5 + 0.5;
    }
    return [positions, colors, sizes];
  }, [count]);

  const uniforms = useMemo(() => ({
    uTime: { value: 0.0 }
  }), []);

  // Animation xoay dải thiên hà
  useFrame((state) => {
    if (pointsRef.current) {
      uniforms.uTime.value = state.clock.elapsedTime;
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.1;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
        <bufferAttribute attach="attributes-size" count={count} array={sizes} itemSize={1} />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexColors={true}
      />
    </points>
  );
}