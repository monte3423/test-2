
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Главная', href: '#' },
    { name: 'Меню', href: '#menu' },
    { name: 'О нас', href: '#about' },
    { name: 'Галерея', href: '#gallery' },
    { name: 'Контакты', href: '#contacts' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#F5F1E8]/95 shadow-md py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#" className="text-3xl font-serif font-bold text-[#6F4E37] hover:opacity-80 transition-opacity">
          Брауни
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-[#3E2723] hover:text-[#6F4E37] font-medium transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#booking"
            className="bg-[#6F4E37] text-[#F5F1E8] px-6 py-2 rounded-full font-semibold hover:bg-[#8B4513] transition-colors shadow-sm"
          >
            Забронировать
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-[#6F4E37]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F5F1E8] border-t border-[#6F4E37]/10 py-6 px-6 absolute top-full left-0 right-0 shadow-xl flex flex-col space-y-4">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-[#3E2723] text-lg font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#booking"
            className="bg-[#6F4E37] text-center text-[#F5F1E8] px-6 py-3 rounded-xl font-semibold"
            onClick={() => setMobileMenuOpen(false)}
          >
            Забронировать столик
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
