/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  MessageCircle, 
  Scissors, 
  Sparkles, 
  Heart, 
  Clock, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SERVICES = [
  {
    title: 'Corte & Estilo',
    description: 'Cortes modernos e clássicos para realçar seu rosto.',
    icon: <Scissors className="w-6 h-6" />,
    price: 'A partir de R$ 60'
  },
  {
    title: 'Coloração',
    description: 'Técnicas avançadas de mechas, luzes e tintura.',
    icon: <Sparkles className="w-6 h-6" />,
    price: 'A partir de R$ 150'
  },
  {
    title: 'Manicure & Pedicure',
    description: 'Cuidado completo para suas mãos e pés.',
    icon: <Heart className="w-6 h-6" />,
    price: 'A partir de R$ 40'
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const whatsappNumber = '5519996034750';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Olá! Gostaria de agendar um horário no Madeixas.`;

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-pink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
                <Scissors className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-serif font-bold tracking-tight bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Madeixas
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#inicio" className="text-sm font-medium hover:text-pink-600 transition-colors">Início</a>
              <a href="#servicos" className="text-sm font-medium hover:text-pink-600 transition-colors">Serviços</a>
              <a href="#sobre" className="text-sm font-medium hover:text-pink-600 transition-colors">Sobre</a>
              <a href="#contato" className="text-sm font-medium hover:text-pink-600 transition-colors">Contato</a>
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-pink-600 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-pink-700 transition-all shadow-md hover:shadow-lg"
              >
                Agendar Agora
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-pink-600">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-pink-100 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-2">
                <a href="#inicio" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-stone-700 hover:text-pink-600">Início</a>
                <a href="#servicos" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-stone-700 hover:text-pink-600">Serviços</a>
                <a href="#sobre" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-stone-700 hover:text-pink-600">Sobre</a>
                <a href="#contato" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-stone-700 hover:text-pink-600">Contato</a>
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-pink-600 text-white px-6 py-3 rounded-full text-base font-semibold"
                >
                  Agendar via WhatsApp
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-pink-600 uppercase bg-pink-50 rounded-full">
              Americana - SP
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6 text-stone-900">
              Realce sua <span className="text-purple-600 italic">beleza</span> natural.
            </h1>
            <p className="text-lg text-stone-600 mb-8 max-w-lg">
              No Madeixas, transformamos seu visual com carinho e profissionalismo. Venha viver uma experiência única de cuidado e estilo.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-pink-600 text-white px-8 py-4 rounded-full font-bold hover:bg-pink-700 transition-all shadow-xl hover:-translate-y-1"
              >
                <MessageCircle className="w-5 h-5" />
                Agendar Horário
              </a>
              <a 
                href="#servicos"
                className="flex items-center gap-2 bg-white text-pink-600 border-2 border-pink-100 px-8 py-4 rounded-full font-bold hover:border-pink-200 transition-all"
              >
                Ver Serviços
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://nucleocursos.com.br/blog/wp-content/uploads/2022/10/Uma-profissao-com-alta-rentabilidade.jpeg" 
                alt="Madeixas Salon" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Nossos Serviços</h2>
            <div className="w-20 h-1.5 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -10 }}
                className="p-8 rounded-3xl bg-stone-50 border border-stone-100 hover:border-pink-200 transition-all shadow-sm hover:shadow-xl"
              >
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-pink-600 mb-6 shadow-sm">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-stone-600 mb-6">{service.description}</p>
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-purple-600">{service.price}</span>
                  <ChevronRight className="text-pink-300 w-5 h-5" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-24 bg-purple-50">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://setuscursos.com.br/storage/app/thumbnails/550_x_350/course-covers/dd2842b7-aec4-4762-9450-dfd34ec24166/cabeleireira.jpg" 
                alt="Hair Styling" 
                className="rounded-2xl shadow-lg"
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://www.visualmidiablumenau.com.br/uploads/cursos/curso-de-cabeleireiro-profissional1.png" 
                alt="Nail Art" 
                className="rounded-2xl shadow-lg mt-8"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-4xl font-serif font-bold mb-6">O Espaço Madeixas</h2>
            <p className="text-lg text-stone-600 mb-6 leading-relaxed">
              Localizado no coração de Americana, o Madeixas é mais do que um salão. É um refúgio de bem-estar onde cada detalhe foi pensado para você se sentir especial.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 bg-pink-100 rounded-full flex items-center justify-center text-pink-600">
                  <Sparkles className="w-4 h-4" />
                </div>
                <span className="font-medium">Produtos de alta qualidade</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 bg-pink-100 rounded-full flex items-center justify-center text-pink-600">
                  <Sparkles className="w-4 h-4" />
                </div>
                <span className="font-medium">Atendimento personalizado</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 bg-pink-100 rounded-full flex items-center justify-center text-pink-600">
                  <Sparkles className="w-4 h-4" />
                </div>
                <span className="font-medium">Ambiente climatizado e acolhedor</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact & Info */}
      <section id="contato" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-stone-900 text-white p-12 rounded-[2.5rem] shadow-2xl">
              <h2 className="text-3xl font-serif font-bold mb-8">Onde Estamos</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <MapPin className="text-pink-500 shrink-0" />
                  <div>
                    <p className="font-bold">Endereço</p>
                    <p className="text-stone-400">Americana - SP</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone className="text-pink-500 shrink-0" />
                  <div>
                    <p className="font-bold">Telefone / WhatsApp</p>
                    <p className="text-stone-400">(19) 99603-4750</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Clock className="text-pink-500 shrink-0" />
                  <div>
                    <p className="font-bold">Horário de Funcionamento</p>
                    <p className="text-stone-400">Terça a Sábado: 09h às 19h</p>
                  </div>
                </div>
              </div>
              <div className="mt-12 flex gap-4">
                <a href="#" className="w-10 h-10 bg-stone-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-stone-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div className="flex flex-col justify-center">
              <h2 className="text-4xl font-serif font-bold mb-6">Pronta para brilhar?</h2>
              <p className="text-lg text-stone-600 mb-8">
                Não deixe para depois o cuidado que você merece hoje. Clique no botão abaixo e fale diretamente conosco no WhatsApp para agendar seu horário em Americana.
              </p>
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-green-500 text-white px-10 py-5 rounded-full text-xl font-bold hover:bg-green-600 transition-all shadow-xl hover:scale-105"
              >
                <MessageCircle className="w-6 h-6" />
                Chamar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-stone-100 text-center text-stone-500 text-sm">
        <div className="max-w-7xl mx-auto px-4">
          <p>© 2024 Madeixas Salão de Beleza - Americana, SP. Todos os direitos reservados.</p>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.a 
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-green-600 transition-colors"
      >
        <MessageCircle className="w-8 h-8" />
        <span className="absolute -top-2 -right-2 flex h-5 w-5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-5 w-5 bg-green-500 border-2 border-white"></span>
        </span>
      </motion.a>
    </div>
  );
}
