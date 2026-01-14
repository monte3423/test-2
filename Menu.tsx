
import React from 'react';
import { MENU_ITEMS } from '../constants';

const Menu: React.FC = () => {
  return (
    <section id="menu" className="py-24 bg-[#FAF3E0]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[#8B4513] font-bold uppercase tracking-widest text-sm mb-4 block">Наше меню</span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#3E2723] mb-6">Популярные позиции</h2>
          <div className="w-24 h-1 bg-[#6F4E37] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MENU_ITEMS.map((item) => (
            <div key={item.id} className="group bg-[#F5F1E8] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-[#F5F1E8] px-3 py-1 rounded-full text-sm font-bold text-[#6F4E37] shadow-sm">
                  {item.price}
                </div>
              </div>
              <div className="p-6 flex-grow">
                <h3 className="text-xl font-serif text-[#3E2723] mb-2 group-hover:text-[#6F4E37] transition-colors">{item.title}</h3>
                <p className="text-[#3E2723]/70 text-sm leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="border-2 border-[#6F4E37] text-[#6F4E37] px-10 py-3 rounded-full font-bold hover:bg-[#6F4E37] hover:text-[#F5F1E8] transition-all">
            Смотреть полное меню
          </button>
        </div>
      </div>
    </section>
  );
};

export default Menu;
