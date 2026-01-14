
import React from 'react';
import { FEATURES } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#F5F1E8]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="relative">
              <img 
                src="https://picsum.photos/seed/cafe-interior-about/800/1000" 
                alt="Интерьер Брауни" 
                className="rounded-3xl shadow-2xl z-10 relative"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[#6F4E37] rounded-3xl -z-10 hidden sm:block"></div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <span className="text-[#8B4513] font-bold uppercase tracking-widest text-sm mb-4 block">О нашем кафе</span>
            <h2 className="text-4xl md:text-5xl font-serif text-[#3E2723] mb-8 leading-tight">
              Мы верим, что счастье кроется в мелочах
            </h2>
            <p className="text-[#3E2723]/80 text-lg mb-10 leading-relaxed">
              Кафе «Брауни» — это не просто место, где можно выпить кофе. Это пространство, созданное для вашего комфорта. Мы тщательно отбираем зерна, сотрудничаем с локальными фермерами и готовим каждый десерт с любовью. Наша философия проста: качественные продукты, искреннее гостеприимство и атмосфера, в которую хочется возвращаться.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {FEATURES.map((item, idx) => (
                <div key={idx} className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-[#6F4E37]/10 text-[#6F4E37] rounded-2xl flex items-center justify-center mb-4">
                    {item.icon}
                  </div>
                  <h3 className="font-serif text-xl text-[#3E2723] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#3E2723]/70">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
