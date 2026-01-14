
import React from 'react';
import { GALLERY_ITEMS } from '../constants';

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-[#F5F1E8]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16">
          <div className="max-w-xl">
            <span className="text-[#8B4513] font-bold uppercase tracking-widest text-sm mb-4 block">Галерея</span>
            <h2 className="text-4xl md:text-5xl font-serif text-[#3E2723] leading-tight">
              Загляните в наш <br />маленький мир
            </h2>
          </div>
          <p className="text-[#3E2723]/60 max-w-sm mt-6 md:mt-0">
            Каждый кадр передает частичку тепла и любви, которую мы вкладываем в наше дело каждый день.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <div 
              key={item.id} 
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${
                idx === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <img 
                src={item.image} 
                alt={item.alt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#3E2723]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white border border-white/40 px-6 py-2 rounded-full text-sm">Посмотреть</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
