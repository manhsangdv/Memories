// src/components/UI/Loader.jsx
import { useState, useEffect } from 'react';
import { photos } from '../../data/photos';

export default function Loader({ onStart }) {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let loadedCount = 0;
    const totalAssets = photos.length + 1; // 40 ảnh + 1 bài nhạc

    const assetLoaded = () => {
      loadedCount++;
      const currentProgress = Math.floor((loadedCount / totalAssets) * 100);
      setProgress(currentProgress);

      if (loadedCount === totalAssets) {
        setTimeout(() => setIsLoaded(true), 800);
      }
    };

    // Preload ảnh bằng Javascript Image Object
    photos.forEach((photo) => {
      const img = new Image();
      img.src = photo.url;
      img.onload = assetLoaded;
      img.onerror = assetLoaded; // Bỏ qua lỗi để tránh crash ứng dụng
    });

    // Preload Audio
    const audio = new Audio();
    audio.src = '/src/assets/music/music.mp3';
    audio.oncanplaythrough = assetLoaded;
    audio.onerror = assetLoaded;
  }, []);

  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#050510] text-white font-serif selection:bg-transparent">
      {!isLoaded ? (
        // Giai đoạn đang nạp dữ liệu
        <div className="flex flex-col items-center transition-all duration-500">
          <h2 className="text-sm tracking-[0.3em] uppercase opacity-60 mb-4 animate-pulse">
            Save the memories
          </h2>
          <div className="w-48 h-[1px] bg-white/10 relative overflow-hidden rounded-full">
            <div 
              className="h-full bg-white transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs font-sans tracking-widest mt-2 opacity-40">{progress}%</p>
        </div>
      ) : (
      // Giai đoạn sẵn sàng kích hoạt
        <div className="flex flex-col items-center animate-fadeIn">
          <button 
            onClick={onStart}
            className="group relative flex items-center justify-center w-20 h-20 transition-transform duration-500 hover:scale-110 active:scale-95 focus:outline-none"
          >
            {/* Hiệu ứng hào quang xung quanh ngôi sao */}
            <div className="absolute inset-0 bg-white/5 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* SVG Ngôi sao tâm điểm phát sáng */}
            <svg 
              className="w-8 h-8 text-white filter drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] cursor-pointer"
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M12 1.5l3.24 6.57 7.26 1.05-5.25 5.12 1.24 7.23L12 18.08l-6.49 3.41 1.24-7.23-5.25-5.12 7.26-1.05z"/>
            </svg>
          </button>
          
          {/* Đã thêm class "text-center" vào dòng dưới */}
          <p className="text-center text-xs uppercase tracking-[0.4em] text-white/50 mt-4 pointer-events-none">
            Chẳng biết gọi là gì nữa nhưng cứ nhấp vào ngôi sao nha 
          </p>
        </div>
      )}
    </div>
  );
}