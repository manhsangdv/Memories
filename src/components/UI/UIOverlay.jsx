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
          Anh đã vui vì hận em lắm, nhưng chữ hận bé quá không bằng chữ thương. Anh đã bật cười khi biết những chuyện em làm với anh, nhưng giờ anh lại bật khóc vì những cảnh vật cứ tua đi tua lại trong đầu mình. Anh không biết gọi tên cảm xúc này là gì, chỉ biết rằng nó đau đến mức mọi thứ trong mình lại nhức nhói. Trái tim nặng trĩu đến mắc điều duy nhất anh muốn là được khóc. Anh muốn bản thân thôi suy nghĩ nhưng không biết làm thế nào thì lòng mình mới nhẹ đi nữa. Và anh sẽ tội nghiệp lắm khi xó xỉnh nào cũng có kỉ niệm với em...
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
           HOA SƯA Ở CHÙA TRẤN QUỐC ĐÃ NỞ TRẮNG TRỜI RỒI
        </p>
      </div>

    </div>
  );
}