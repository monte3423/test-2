
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://picsum.photos/seed/cafe-hero/1920/1080")',
          backgroundPosition: 'center',
          backgroundSize: 'cover'
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center text-[#F5F1E8]">
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 drop-shadow-lg leading-tight">
          Настоящий вкус уюта
        </h1>
        <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto opacity-90 font-light">
          Погрузитесь в атмосферу спокойствия, аромата свежего кофе и изысканных домашних десертов.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="#booking"
            className="bg-[#6F4E37] text-[#F5F1E8] px-10 py-4 rounded-full text-lg font-bold hover:bg-[#8B4513] transition-all transform hover:scale-105 shadow-xl w-full sm:w-auto"
          >
            Забронировать
          </a>
          <a 
            href="#menu"
            className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-white/20 transition-all w-full sm:w-auto"
          >
            Смотреть меню
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
