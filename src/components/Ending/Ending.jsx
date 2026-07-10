// src/components/Ending/Ending.jsx
import { useEffect, useState } from 'react';
import gsap from 'gsap';

export default function Ending({ isTriggered }) {
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (isTriggered) {
      setShouldRender(true);
      
      const tl = gsap.timeline();
      
      // 1. Phủ màn đen toàn bộ màn hình
      tl.to('.ending-overlay', {
        backgroundColor: '#000000',
        opacity: 1,
        duration: 3,
        ease: 'power2.inOut'
      })
      // 2. Hiện dòng chữ Ending
      .fromTo('.ending-text', 
        { opacity: 0, scale: 0.9, letterSpacing: '0.1em' },
        { opacity: 1, scale: 1, letterSpacing: '0.3em', duration: 4, ease: 'power3.out' }
      )
      // 3. Hiện lời chúc cuối
      .fromTo('.ending-subtext',
        { opacity: 0, y: 10 },
        { opacity: 0.6, y: 0, duration: 2, ease: 'power2.out' },
        '-=2'
      );
    }
  }, [isTriggered]);

  if (!shouldRender) return null;

  return (
    <div className="ending-overlay absolute inset-0 z-50 flex flex-col items-center justify-center opacity-0 pointer-events-none text-white font-serif">
      <h1 className="ending-text text-2xl md:text-4xl uppercase font-light text-center">
        Happy Anniversary
      </h1>
      <p className="ending-subtext text-xs tracking-widest mt-6 italic">
        Thank you for being my universe.
      </p>
    </div>
  );
}