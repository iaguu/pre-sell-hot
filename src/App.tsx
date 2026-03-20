import React, { useState, useEffect } from 'react';
import { FaFire, FaLock, FaMobile, FaGem, FaVideo, FaStar, FaTelegram, FaCheckCircle, FaClock, FaDownload, FaHeart } from 'react-icons/fa';
import './index.css';

// Facebook Pixel TypeScript declaration
declare global {
  interface Window {
    fbq?: (action: string, eventName: string, parameters?: object) => void;
  }
}

interface CountdownTime {
  hours: number;
  minutes: number;
  seconds: number;
}

const App: React.FC = () => {
  const [countdown, setCountdown] = useState<CountdownTime>({ hours: 23, minutes: 59, seconds: 59 });
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        const totalSeconds = prev.hours * 3600 + prev.minutes * 60 + prev.seconds - 1;
        
        if (totalSeconds <= 0) {
          return { hours: 0, minutes: 0, seconds: 0 };
        }
        
        return {
          hours: Math.floor(totalSeconds / 3600),
          minutes: Math.floor((totalSeconds % 3600) / 60),
          seconds: totalSeconds % 60
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleCTAClick = () => {
    // Facebook Pixel tracking
    if (window.fbq) {
      window.fbq('track', 'Lead', {
        content_name: 'Telegram CTA Click',
        content_category: 'Conversion'
      });
    }
    window.open('https://t.me/Videosvaz4dos_bot', '_blank');
  };

  const features = [
    { icon: <FaFire className="text-4xl text-orange-400" />, title: '+10TB de Vídeos', description: 'Conteúdo exclusivo e atualizado diariamente' },
    { icon: <FaLock className="text-4xl text-green-400" />, title: 'Acesso Imediato', description: 'Sem esperas, acesso instantâneo ao conteúdo' },
    { icon: <FaMobile className="text-4xl text-blue-400" />, title: 'Compatível com Todos', description: 'Funciona em celular, tablet e computador' },
    { icon: <FaGem className="text-4xl text-purple-400" />, title: 'Conteúdo Vazado', description: 'Cenas privadas e packs exclusivos' },
    { icon: <FaDownload className="text-4xl text-yellow-400" />, title: 'Download Ilimitado', description: 'Baixe quantos vídeos quiser' },
    { icon: <FaVideo className="text-4xl text-red-400" />, title: 'Atualizações Diárias', description: 'Novo conteúdo todos os dias' }
  ];

  const testimonials = [
    { name: 'Ana S.', text: 'Incrível! Vale muito cada centavo.', rating: 5 },
    { name: 'Carlos M.', text: 'O melhor conteúdo que já achei!', rating: 5 },
    { name: 'Maria J.', text: 'Atualizações diárias, simplesmente perfeito.', rating: 5 }
  ];

  return (
    <div className="min-h-screen text-white overflow-x-hidden">
      {/* Header */}
      <header className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50 border-b border-hot-pink/30">
        <div className="container mx-auto px-2 md:px-4 py-2 md:py-3 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-2 md:mb-0">
            <FaFire className="text-xl md:text-2xl text-orange-400" />
            <span className="text-lg md:text-xl font-bold glow-text">HOT CONTENT</span>
          </div>
          <div className="flex items-center space-x-2 md:space-x-4">
            <div className="flex items-center space-x-2">
              <FaClock className="text-red-400 text-sm md:text-base" />
              <span className="text-xs md:text-sm">Oferta por tempo limitado:</span>
              <span className="ml-2 font-mono text-hot-pink text-xs md:text-sm">
                {String(countdown.hours).padStart(2, '0')}:{String(countdown.minutes).padStart(2, '0')}:{String(countdown.seconds).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4">
        <div className="container mx-auto text-center">
          <div className="mb-8 animate-bounce-slow">
            <FaFire className="text-6xl text-orange-400 mx-auto" />
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 glow-text px-4">
            +10TB DE VÍDEOS EXCLUSIVOS
          </h1>
          
          <div className="text-xl md:text-2xl lg:text-3xl mb-8 text-yellow-300 font-bold animate-pulse px-4">
            CONTEÚDO VAZADO • ACESSO IMEDIATO
          </div>

          <div className="bg-black/60 backdrop-blur-sm rounded-2xl p-4 md:p-6 mb-8 neon-border max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4 text-left">
              <div className="flex items-center space-x-2">
                <FaCheckCircle className="text-green-400 text-lg md:text-xl" />
                <span className="text-sm md:text-base">Cenas Privadas</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaCheckCircle className="text-green-400 text-lg md:text-xl" />
                <span className="text-sm md:text-base">Packs Diários Novos</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaCheckCircle className="text-green-400 text-lg md:text-xl" />
                <span className="text-sm md:text-base">Download Ilimitado</span>
              </div>
            </div>
          </div>

          <button
            onClick={handleCTAClick}
            className="cta-button text-base md:text-xl mb-4 mx-auto max-w-xs md:max-w-none"
          >
            <FaTelegram className="text-lg md:text-2xl" />
            <span>ACESSAR AGORA - TELEGRAM</span>
          </button>

          <p className="text-xs md:text-sm text-gray-300 px-4">
            Clique e seja redirecionado automaticamente para nosso bot
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-black/30">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12 glow-text px-4">
            O QUE VOCÊ VAI ENCONTRAR
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-purple-800/50 to-pink-800/50 backdrop-blur-sm rounded-xl p-4 md:p-6 neon-border hover:scale-105 transform transition-all duration-300"
              >
                <div className="text-3xl md:text-4xl mb-4 flex justify-center">{feature.icon}</div>
                <h3 className="text-lg md:text-xl font-bold mb-2 text-hot-pink text-center">{feature.title}</h3>
                <p className="text-gray-300 text-sm md:text-base text-center">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12 glow-text px-4">
            O QUE NOSSOS USUÁRIOS DIZEM
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-black/50 backdrop-blur-sm rounded-xl p-4 md:p-6 neon-border"
              >
                <div className="flex justify-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-lg md:text-xl" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic text-sm md:text-base text-center">"{testimonial.text}"</p>
                <p className="text-hot-pink font-bold text-center text-sm md:text-base">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4 bg-gradient-to-r from-hot-pink/20 to-neon-purple/20">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 md:mb-6 glow-text px-4">
            NÃO PERCA ESSA OPORTUNIDADE!
          </h2>
          
          <p className="text-lg md:text-xl mb-6 md:mb-8 text-gray-300 px-4">
            Acesso limitado +10TB de conteúdo exclusivo por tempo limitado
          </p>

          <button
            onClick={handleCTAClick}
            className="cta-button text-lg md:text-2xl mx-auto max-w-xs md:max-w-none"
          >
            <FaTelegram className="text-2xl md:text-3xl" />
            <span>ENTRAR NO TELEGRAM AGORA</span>
          </button>

          <div className="mt-6 md:mt-8 text-xs md:text-sm text-gray-400 px-4">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <FaCheckCircle className="text-green-400" />
              <p>Acesso imediato após entrar no bot</p>
            </div>
            <div className="flex items-center justify-center space-x-2 mb-2">
              <FaCheckCircle className="text-green-400" />
              <p>Conteúdo atualizado diariamente</p>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <FaCheckCircle className="text-green-400" />
              <p>Suporte 24/7</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/80 py-8 px-4 border-t border-hot-pink/30">
        <div className="container mx-auto text-center">
          <div className="flex justify-center items-center space-x-2 md:space-x-4 mb-4">
            <FaFire className="text-xl md:text-2xl text-orange-400" />
            <span className="text-lg md:text-xl font-bold glow-text">HOT CONTENT</span>
            <FaHeart className="text-xl md:text-2xl text-red-400" />
          </div>
          <p className="text-gray-400 text-xs md:text-sm">
            © 2024 Hot Content. Todos os direitos reservados. | +18 apenas
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
