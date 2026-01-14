
import React, { useState } from 'react';
import { Instagram, Send, MapPin, Phone, Clock, Mail, Key, Copy, Check } from 'lucide-react';
import { SSH_PUBLIC_KEY } from '../constants';

const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(SSH_PUBLIC_KEY);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contacts" className="bg-[#3E2723] text-[#F5F1E8] pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mb-16">
          {/* Logo & About */}
          <div>
            <h2 className="text-4xl font-serif font-bold mb-6 text-[#F5F1E8]">Брауни</h2>
            <p className="opacity-60 text-lg leading-relaxed mb-8">
              Ваш уютный уголок в центре города. Мы создаем моменты, которые остаются в памяти навсегда.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#6F4E37] transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#6F4E37] transition-all">
                <Send size={20} />
              </a>
            </div>
            
            {/* Developer/SSH Section */}
            <div className="mt-12 p-4 bg-black/20 rounded-2xl border border-white/5">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest opacity-40">
                  <Key size={14} />
                  <span>Public SSH Key</span>
                </div>
                <button 
                  onClick={copyToClipboard}
                  className="p-1 hover:text-[#6F4E37] transition-colors"
                  title="Скопировать ключ"
                >
                  {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                </button>
              </div>
              <div className="text-[10px] font-mono break-all opacity-30 select-all leading-tight">
                {SSH_PUBLIC_KEY}
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-xl font-serif mb-6 uppercase tracking-wider">Контакты</h3>
            <div className="flex items-start gap-4">
              <MapPin className="text-[#8B4513] flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold">Адрес:</p>
                <p className="opacity-60">ул. Кофейная, 15, Санкт-Петербург</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="text-[#8B4513] flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold">Телефон:</p>
                <p className="opacity-60">+7 (812) 123-45-67</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Clock className="text-[#8B4513] flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold">Часы работы:</p>
                <p className="opacity-60">Ежедневно: 08:00 – 22:00</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Mail className="text-[#8B4513] flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold">Email:</p>
                <p className="opacity-60">hello@brownie-cafe.ru</p>
              </div>
            </div>
          </div>

          {/* Map (Schematic/Placeholder) */}
          <div>
            <h3 className="text-xl font-serif mb-6 uppercase tracking-wider">Мы на карте</h3>
            <div className="rounded-2xl overflow-hidden h-64 relative">
              <img 
                src="https://picsum.photos/seed/map-placeholder/600/600" 
                alt="Map" 
                className="w-full h-full object-cover grayscale opacity-50"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="bg-[#6F4E37] p-3 rounded-full animate-pulse shadow-2xl">
                    <MapPin size={32} />
                 </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md p-3 rounded-xl text-xs text-center border border-white/20">
                Нажмите, чтобы открыть в Яндекс.Картах
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm opacity-40">
          <p>© 2024 Кафе «Брауни». Все права защищены.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:underline">Политика конфиденциальности</a>
            <a href="#" className="hover:underline">Условия использования</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
