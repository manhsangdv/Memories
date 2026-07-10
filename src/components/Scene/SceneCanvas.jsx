import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import PhotoSphere from '../Sphere/PhotoSphere';
import CameraController from './CameraController';
import Particles from './Particles';

export default function SceneCanvas({ isStarted, isIntroFinished, selectedPhoto, setSelectedPhoto }) {
  return (
    <Canvas 
      camera={{ position: [0, 0, 30], fov: 45 }}
      gl={{ antialias: true, alpha: false }}
      dpr={[1, 2]} 
      // ĐÃ SỬA: Thêm sự kiện click ra ngoài không gian thì bỏ chọn ảnh
      onPointerMissed={() => setSelectedPhoto(null)}
    >
      <color attach="background" args={['#050510']} />
      
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <Environment preset="city" /> 
      
      <Particles count={3000} />
      
      {isIntroFinished && (
        <PhotoSphere 
          isStarted={isStarted} 
          selectedPhoto={selectedPhoto}
          setSelectedPhoto={setSelectedPhoto}
        />
      )}
      
      <CameraController 
        isStarted={isStarted} 
        selectedPhotoPosition={selectedPhoto?.position || null} 
      />
    </Canvas>
  );
}