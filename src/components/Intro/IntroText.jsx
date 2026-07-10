// src/components/Intro/IntroText.jsx
import { useEffect, useState } from 'react';
import gsap from 'gsap';

export default function IntroText({ onComplete }) {
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setShouldRender(false); // Unmount hoàn toàn khỏi cấu trúc React
        if (onComplete) onComplete(); // Báo hiệu kết thúc giai đoạn Intro
      }
    });

    // Cấu hình Timeline hoạt họa cho chữ chữ xuất hiện rồi tan biến
    tl.fromTo('.intro-title', 
      { opacity: 0, y: 30, letterSpacing: '0.2em' },
      { opacity: 1, y: 0, letterSpacing: '0.4em', duration: 2.5, ease: 'power3.out' }
    )
    .fromTo('.intro-subtitle', 
      { opacity: 0 },
      { opacity: 0.6, duration: 1.5, ease: 'power2.out' }, 
      '-=1.5' // Chạy đồng thời trước khi tiêu đề chính kết thúc 1.5s
    )
    .to('.intro-container', {
      opacity: 0,
      blur: 10,
      duration: 1.5,
      delay: 1.5, // Giữ chữ hiển thị trên màn hình 1.5 giây
      ease: 'power2.inOut'
    });
  }, [onComplete]);

  if (!shouldRender) return null;

  return (
    <div className="intro-container absolute inset-0 z-40 flex flex-col items-center justify-center bg-black/40 text-white font-serif select-none pointer-events-none">
      <h1 className="intro-title text-3xl md:text-5xl uppercase font-light tracking-[0.4em] text-center filter drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
        Our Universe
      </h1>
      <p className="intro-subtitle text-xs md:text-sm tracking-[0.2em] italic font-light opacity-60 mt-4 text-center">
        Nhớ chạm vào ảnh em nhé...
      </p>
    </div>
  );
}