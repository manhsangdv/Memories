import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function UIOverlay({ selectedPhoto, onClose }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (selectedPhoto) {
      gsap.fromTo(containerRef.current, 
        { opacity: 0, scale: 0.9 }, 
        { opacity: 1, scale: 1, duration: 0.8, ease: 'power2.out', delay: 0.3 } 
      );
    }
  }, [selectedPhoto]);

  if (!selectedPhoto) return null;

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 z-40 flex flex-col items-center justify-center px-4 pointer-events-none"
    >
      
      {/* KHỐI CHÍNH GIỮA */}
      <div className="flex flex-col items-center text-center px-6 md:px-12 py-10 rounded-2xl bg-black/50 backdrop-blur-md w-full max-w-3xl shadow-2xl border border-white/10">
        <p 
          className="text-xl md:text-3xl lg:text-4xl text-white font-serif leading-relaxed mb-10"
          style={{ 
            textShadow: '2px 4px 8px rgba(0,0,0,1)' 
          }}
        >
          "Nếu em cần người tốt hơn anh sẽ cố gắng tốt hơn, nhưng nếu em cần người khác anh sẽ không thể làm được mất."
        </p>
        
        <button
          onClick={onClose}
          className="pointer-events-auto px-10 py-3 rounded-full border border-white/50 bg-black/40 text-white text-xs md:text-sm uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-300"
        >
          Trở về
        </button>
      </div>

      {/* DÒNG CHỮ DƯỚI CÙNG ĐÃ ĐƯỢC ĐỒNG BỘ FONT */}
      <div className="absolute bottom-24 md:bottom-32 left-0 right-0 text-center px-4">
        <p 
          className="text-sm md:text-base lg:text-lg text-white font-serif leading-relaxed"
          style={{ 
            textShadow: '2px 4px 8px rgba(0,0,0,1)' 
          }}
        >
          Tình yêu ban đầu lúc nào cũng đẹp cả, chỉ là thời gian làm nó phai mòn thôi. Anh vẫn mong rằng cái gì hư thì mình sẽ cố gắng sửa, anh mong là em sẽ không bỏ cuộc với anh. Em hãy dành thời gian suy nghĩ, anh vẫn sẽ đợi lời phản hồi từ em, yêu dấu nhé!
        </p>
      </div>

    </div>
  );
}