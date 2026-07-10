import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import gsap from 'gsap';

export default function CameraController({ isStarted, selectedPhotoPosition }) {
  const { camera } = useThree();

  useEffect(() => {
    if (!isStarted) {
      camera.position.set(0, 0, 30);
      return;
    }

    if (selectedPhotoPosition) {
      // Khi xem ảnh: Camera đứng im ở Z=15, ảnh sẽ tự bay tới Z=11
      gsap.to(camera.position, { x: 0, y: 0, z: 15, duration: 1, ease: 'power2.out' });
    } else {
      // Trạng thái bình thường: Camera ở khoảng cách đẹp nhất
      gsap.to(camera.position, { x: 0, y: 0, z: 16, duration: 3, ease: 'power2.inOut' });
    }
  }, [isStarted, selectedPhotoPosition, camera]);

  return null;
}