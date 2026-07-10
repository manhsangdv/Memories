import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

export default function PhotoCard({ url, targetPositions, isSelected, hasSelected, onClick }) {
  const meshRef = useRef();
  const texture = useTexture(url);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    let targetPos;
    let targetScale = new THREE.Vector3(1, 1, 1);
    const isMobile = window.innerWidth < 768;

    if (isSelected) {
      // ĐÃ SỬA: X=0, Y=0 để ảnh nằm chính giữa tâm màn hình tuyệt đối
      targetPos = new THREE.Vector3(0, 0, 10); 
      // Phóng to ảnh đủ để làm nền cho khối chữ
      targetScale = isMobile ? new THREE.Vector3(2.2, 2.2, 2.2) : new THREE.Vector3(3.5, 3.5, 3.5);
    } else if (hasSelected) {
      targetPos = targetPositions.orbitPos;
      targetScale = new THREE.Vector3(0.5, 0.5, 0.5); 
    } else {
      targetPos = targetPositions.spherePos;
    }

    meshRef.current.position.lerp(targetPos, delta * 3);
    meshRef.current.scale.lerp(targetScale, delta * 3);

    if (isSelected) {
      meshRef.current.quaternion.slerp(new THREE.Quaternion().identity(), delta * 4);
    } else {
      meshRef.current.lookAt(0, 0, 0);
    }
  });

  return (
    <mesh ref={meshRef} onClick={onClick}>
      <planeGeometry args={[1.5, 1]} /> 
      <meshBasicMaterial map={texture} side={THREE.DoubleSide} />
    </mesh>
  );
}