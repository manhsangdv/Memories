import { useState } from 'react';
import SceneCanvas from './components/Scene/SceneCanvas';
import Loader from './components/UI/Loader';
import IntroText from './components/Intro/IntroText';
import UIOverlay from './components/UI/UIOverlay';
import Ending from './components/Ending/Ending';
import useAudio from './hooks/useAudio';

export default function App() {
  // 1. Quản lý toàn bộ trạng thái của ứng dụng
  const [isStarted, setIsStarted] = useState(false);
  const [isIntroFinished, setIsIntroFinished] = useState(false);
  const [isEndingTriggered, setIsEndingTriggered] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null); 

  // 2. Kích hoạt âm thanh nền (Tự động phát và tăng âm lượng mượt mà khi isStarted = true)
  useAudio('/music/music.mp3', isStarted);

  // 3. Render giao diện
  return (
    <div className="w-full h-full overflow-hidden bg-[#050510] relative text-white">
      
      {/* LỚP 1: Màn hình Loading ban đầu */}
      {!isStarted && <Loader onStart={() => setIsStarted(true)} />}

      {/* LỚP 2: Chữ Cinematic Intro (Chỉ hiện khi đã start và chưa kết thúc intro) */}
      {isStarted && !isIntroFinished && (
        <IntroText onComplete={() => setIsIntroFinished(true)} />
      )}

      {/* LỚP 3: Giao diện Overlay khi bấm vào xem 1 bức ảnh */}
      <UIOverlay 
        selectedPhoto={selectedPhoto} 
        onClose={() => setSelectedPhoto(null)} 
      />

      {/* LỚP 4: Màn hình kết thúc (Happy Anniversary) */}
      <Ending isTriggered={isEndingTriggered} />

      {/* LỚP 5: Môi trường Không gian 3D (Luôn nằm dưới cùng - z-0) */}
      <div className="absolute inset-0 z-0">
        <SceneCanvas 
          isStarted={isStarted} 
          isIntroFinished={isIntroFinished}
          selectedPhoto={selectedPhoto}
          setSelectedPhoto={setSelectedPhoto} 
        />
      </div>

    </div>
  );
}