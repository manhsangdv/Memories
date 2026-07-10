// src/hooks/useAudio.js
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function useAudio(audioUrl, isStarted) {
  const audioRef = useRef(null);

  useEffect(() => {
    // Khởi tạo đối tượng audio duy nhất
    audioRef.current = new Audio(audioUrl);
    audioRef.current.loop = true;
    audioRef.current.volume = 0; // Bắt đầu ở mức 0 để chạy hiệu ứng Fade In

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [audioUrl]);

  useEffect(() => {
    if (isStarted && audioRef.current) {
      audioRef.current.play()
        .then(() => {
          // Thực hiện hiệu ứng âm thanh lớn dần lên trong vòng 3 giây
          gsap.to(audioRef.current, {
            volume: 0.7, 
            duration: 3,
            ease: 'power1.in'
          });
        })
        .catch((err) => console.log("Trình duyệt chặn autoplay chủ động:", err));
    }
  }, [isStarted]);

  const toggleMute = (isMuted) => {
    if (audioRef.current) {
      gsap.to(audioRef.current, {
        volume: isMuted ? 0 : 0.7,
        duration: 0.5
      });
    }
  };

  return { toggleMute };
}