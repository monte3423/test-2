
import React, { useState } from 'react';

const Booking: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: 2
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Booking submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="booking" className="py-24 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[#FAF3E0] z-0"></div>
      <div 
        className="absolute inset-0 z-0 opacity-5"
        style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/natural-paper.png")' }}
      ></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row">
          {/* Form Info Side */}
          <div className="md:w-2/5 bg-[#6F4E37] p-12 text-[#F5F1E8] flex flex-col justify-center">
            <h2 className="text-3xl font-serif mb-6">Ждем вас в гости</h2>
            <p className="opacity-80 mb-8 leading-relaxed">
              Забронируйте столик заранее, чтобы мы подготовили всё для вашего идеального отдыха.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-[#F5F1E8] rounded-full"></span>
                <span>Более 10 уютных зон</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-[#F5F1E8] rounded-full"></span>
                <span>Wi-Fi для работы</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-[#F5F1E8] rounded-full"></span>
                <span>Dog-friendly кафе</span>
              </li>
            </ul>
          </div>

          {/* Form Side */}
          <div className="md:w-3/5 p-12 bg-[#F5F1E8]">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h3 className="text-2xl font-serif text-[#3E2723] mb-2">Спасибо за бронь!</h3>
                <p className="text-[#3E2723]/70">Мы свяжемся с вами в ближайшее время для подтверждения.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#3E2723] mb-2">Ваше имя</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Иван"
                      className="w-full bg-white border border-[#6F4E37]/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#6F4E37]/30 transition-all"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#3E2723] mb-2">Телефон</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="+7 (999) 000-00-00"
                      className="w-full bg-white border border-[#6F4E37]/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#6F4E37]/30 transition-all"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#3E2723] mb-2">Дата</label>
                    <input 
                      type="date" 
                      required
                      className="w-full bg-white border border-[#6F4E37]/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#6F4E37]/30 transition-all"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#3E2723] mb-2">Время</label>
                    <input 
                      type="time" 
                      required
                      className="w-full bg-white border border-[#6F4E37]/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#6F4E37]/30 transition-all"
                      value={formData.time}
                      onChange={(e) => setFormData({...formData, time: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#3E2723] mb-2">Гости</label>
                    <select 
                      className="w-full bg-white border border-[#6F4E37]/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#6F4E37]/30 transition-all"
                      value={formData.guests}
                      onChange={(e) => setFormData({...formData, guests: parseInt(e.target.value)})}
                    >
                      {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n === 1 ? 'гость' : n < 5 ? 'гостя' : 'гостей'}</option>)}
                    </select>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-[#6F4E37] text-[#F5F1E8] py-4 rounded-xl font-bold text-lg hover:bg-[#8B4513] transition-all shadow-lg hover:shadow-xl transform active:scale-[0.98]"
                >
                  Забронировать сейчас
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
