import { useState, useMemo, useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import PhotoCard from '../Photo/PhotoCard';
import { photos } from '../../data/photos';

export default function PhotoSphere({ isStarted, selectedPhoto, setSelectedPhoto }) {
  const groupRef = useRef();
  const { gl } = useThree();
  const [isDragging, setIsDragging] = useState(false);
  const previousMousePosition = useRef({ x: 0, y: 0 });

  // Tính toán trước vị trí cho 40 tấm ảnh (Hình cầu và Quỹ đạo)
  const positions = useMemo(() => {
    const pos = [];
    const count = photos.length;
    const phi = Math.PI * (3 - Math.sqrt(5)); // Tỷ lệ vàng

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2; 
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;

      // 1. Vị trí trên mặt cầu (Bán kính 5)
      const spherePos = new THREE.Vector3(
        Math.cos(theta) * radiusAtY * 5, y * 5, Math.sin(theta) * radiusAtY * 5
      );

      // 2. Vị trí trên quỹ đạo (Khi có ảnh được chọn, các ảnh khác dạt ra)
      const ringIndex = i % 3; 
      const orbitRadius = 8 + (ringIndex * 2);
      const orbitY = (ringIndex - 1) * 3;
      const orbitPos = new THREE.Vector3(
        Math.cos(theta) * orbitRadius, orbitY, Math.sin(theta) * orbitRadius
      );

      pos.push({ spherePos, orbitPos });
    }
    return pos;
  }, []);

  // Xử lý sự kiện kéo (Drag) để xoay quả cầu
  useEffect(() => {
    if (selectedPhoto) return; // Khóa xoay khi đang xem ảnh chi tiết

    const handlePointerDown = (e) => {
      setIsDragging(true);
      previousMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const handlePointerMove = (e) => {
      if (!isDragging || !groupRef.current) return;
      const deltaX = e.clientX - previousMousePosition.current.x;
      const deltaY = e.clientY - previousMousePosition.current.y;
      
      // Xoay Group theo hướng di chuột
      groupRef.current.rotation.y += deltaX * 0.005;
      groupRef.current.rotation.x += deltaY * 0.005;
      
      previousMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = () => setIsDragging(false);

    const canvas = gl.domElement;
    canvas.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);

    return () => {
      canvas.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isDragging, selectedPhoto, gl]);

  // Xoay tự động mượt mà khi người dùng không kéo
  useFrame((state, delta) => {
    if (!selectedPhoto && !isDragging && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {photos.map((photo, index) => (
        <PhotoCard
          key={photo.id}
          url={photo.url}
          targetPositions={positions[index]}
          isSelected={selectedPhoto?.id === photo.id}
          hasSelected={selectedPhoto !== null}
          // Báo cho component cha biết ảnh nào được click!
          onClick={(e) => {
            e.stopPropagation(); // Ngăn sự kiện click xuyên qua
            setSelectedPhoto(selectedPhoto?.id === photo.id ? null : photo);
          }}
        />
      ))}
    </group>
  );
}