/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  MapPin, 
  Phone, 
  Instagram, 
  Clock, 
  Leaf, 
  Heart, 
  Sparkles, 
  ChevronRight,
  Menu,
  X,
  Star,
  Quote,
  HelpCircle,
  MessageCircle
} from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Início", href: "#home" },
    { name: "Sobre", href: "#about" },
    { name: "Aulas", href: "#classes" },
    { name: "Mantra", href: "#mantra-video" },
    { name: "Depoimentos", href: "#testimonials" },
    { name: "FAQ", href: "#faq" },
    { name: "Contato", href: "#contact" },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-rose-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2">
            <Leaf className="text-rose-600 w-6 h-6" />
            <span className="text-xl font-serif font-semibold tracking-tight text-stone-800">
              Amanda Leme Yoga
            </span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-stone-600 hover:text-rose-600 transition-colors font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-stone-600">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-stone-100 px-4 pt-2 pb-6 space-y-2"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-stone-600 hover:text-rose-600 font-medium"
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => (
  <section id="home" className="relative h-screen flex items-center overflow-hidden pt-20">
    <div className="absolute inset-0 z-0">
      <img
        src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=2000"
        alt="Yoga background"
        className="w-full h-full object-cover opacity-30"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-rose-50/50 to-white"></div>
    </div>
    
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl"
      >
        <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-rose-700 uppercase bg-rose-50 rounded-full">
          Bem-vindo ao seu equilíbrio
        </span>
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-stone-900 leading-tight mb-6">
          Encontre a paz interior com <span className="text-rose-600">Yoga</span>
        </h1>
        <p className="text-xl text-stone-600 mb-10 leading-relaxed">
          Pratique Yoga em Santa Rita do Passa Quatro com Amanda Leme. 
          Aulas presenciais focadas em bem-estar, respiração e conexão profunda.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-rose-600 rounded-xl hover:bg-rose-700 transition-all shadow-lg shadow-rose-200"
          >
            Agendar Aula Experimental
            <ChevronRight className="ml-2 w-5 h-5" />
          </a>
          <a
            href="#classes"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-stone-700 bg-white border-2 border-stone-200 rounded-xl hover:border-rose-600 hover:text-rose-600 transition-all"
          >
            Ver Modalidades
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&q=80&w=800"
              alt="Amanda Leme"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 bg-rose-600 text-white p-8 rounded-2xl hidden lg:block">
            <p className="text-3xl font-serif font-bold">10+</p>
            <p className="text-sm uppercase tracking-widest opacity-80">Anos de Prática</p>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-serif font-bold text-stone-900 mb-6">Sobre Amanda Leme</h2>
          <p className="text-lg text-stone-600 mb-6 leading-relaxed">
            Olá! Sou a Amanda, instrutora de Yoga apaixonada por guiar pessoas em suas jornadas de autoconhecimento e saúde. 
            Minha missão é trazer o Yoga de forma acessível e transformadora para a comunidade de Santa Rita do Passa Quatro.
          </p>
          <p className="text-lg text-stone-600 mb-8 leading-relaxed">
            Acredito que o Yoga vai muito além do tapete; é uma ferramenta para viver com mais presença, 
            calma e vitalidade no dia a dia.
          </p>
          <div className="grid grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-rose-50 rounded-lg text-rose-600">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-stone-900">Hatha Yoga</h4>
                <p className="text-sm text-stone-500">Foco no alinhamento</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-rose-50 rounded-lg text-rose-600">
                <Heart className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-stone-900">Vinyasa</h4>
                <p className="text-sm text-stone-500">Fluidez e respiração</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const Classes = () => {
  const classes = [
    {
      title: "Yoga para Iniciantes",
      desc: "Perfeito para quem está começando. Foco nas posturas básicas e técnicas de respiração.",
      icon: <Leaf className="w-8 h-8" />,
    },
    {
      title: "Vinyasa Flow",
      desc: "Uma prática dinâmica que conecta movimento e respiração de forma fluida.",
      icon: <Sparkles className="w-8 h-8" />,
    },
    {
      title: "Yoga Restaurativo",
      desc: "Focado no relaxamento profundo e alívio do estresse diário.",
      icon: <Heart className="w-8 h-8" />,
    },
  ];

  return (
    <section id="classes" className="py-24 bg-rose-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-serif font-bold text-stone-900 mb-4">Nossas Aulas</h2>
          <p className="text-lg text-stone-600">
            Oferecemos diferentes modalidades para atender às suas necessidades e nível de experiência.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {classes.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-shadow border border-rose-100"
            >
              <div className="text-rose-600 mb-6">{item.icon}</div>
              <h3 className="text-2xl font-serif font-bold text-stone-900 mb-4">{item.title}</h3>
              <p className="text-stone-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const YoutubeMantra = () => (
  <section id="mantra-video" className="py-24 bg-stone-900 text-white overflow-hidden relative">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        <div className="w-16 h-16 bg-rose-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
          <Sparkles className="w-8 h-8 text-rose-400" />
        </div>
        <h2 className="text-4xl font-serif font-bold mb-6">Mantra de Cura e Paz</h2>
        <p className="text-lg text-stone-400 mb-12 max-w-2xl mx-auto">
          Acompanhe este mantra sagrado para elevar sua vibração e encontrar serenidade profunda durante sua prática ou meditação.
        </p>
        
        <div className="relative aspect-video rounded-[2rem] overflow-hidden shadow-2xl border-4 border-stone-800 group">
          <iframe
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/bToCA9d4sqY"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
      </motion.div>
    </div>
    
    {/* Decorative background elements */}
    <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
    <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose-500/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2"></div>
  </section>
);

const Testimonials = () => {
  const testimonials = [
    {
      name: "Mariana Silva",
      role: "Aluna há 2 anos",
      content: "As aulas da Amanda transformaram minha relação com o estresse. Sinto-me muito mais centrada e disposta no meu dia a dia.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "Ricardo Santos",
      role: "Praticante de Vinyasa",
      content: "Excelente profissional. A Amanda tem uma sensibilidade incrível para ajustar a prática ao que o nosso corpo precisa no momento.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "Beatriz Oliveira",
      role: "Iniciante",
      content: "Tinha medo de não conseguir acompanhar, mas a Amanda conduz as aulas de forma muito acolhedora. Recomendo para todos!",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-stone-900 mb-4">Relatos de Nossos Alunos</h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Histórias reais de transformação e bem-estar através da prática do Yoga.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-rose-50/50 p-8 rounded-[2rem] border border-rose-100 relative"
            >
              <Quote className="absolute top-6 right-8 w-10 h-10 text-rose-200" />
              <div className="flex items-center gap-4 mb-6">
                <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-bold text-stone-900">{t.name}</h4>
                  <p className="text-sm text-rose-600 font-medium">{t.role}</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-stone-600 italic leading-relaxed">"{t.content}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "Nunca pratiquei Yoga, posso começar?",
      a: "Com certeza! Temos turmas específicas para iniciantes onde ensinamos os fundamentos básicos de respiração e posturas com toda a calma e segurança."
    },
    {
      q: "Preciso ter flexibilidade para fazer Yoga?",
      a: "Não. A flexibilidade é um resultado da prática, não um pré-requisito. O Yoga é adaptável para todos os tipos de corpos."
    },
    {
      q: "O que devo levar para a aula?",
      a: "Recomendamos roupas confortáveis que permitam o movimento. Se você tiver seu próprio tapete (mat), pode trazer, mas também disponibilizamos no estúdio."
    },
    {
      q: "Quantas vezes por semana devo praticar?",
      a: "Para sentir os benefícios, recomendamos pelo menos 2 vezes por semana, mas mesmo uma prática semanal já traz resultados positivos para a mente e o corpo."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-rose-50/50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <HelpCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
          <h2 className="text-4xl font-serif font-bold text-stone-900 mb-4">Dúvidas Frequentes</h2>
          <p className="text-lg text-stone-600">
            Tudo o que você precisa saber para começar sua jornada conosco.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl border border-rose-100 overflow-hidden shadow-sm">
              <button
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-rose-50/30 transition-colors"
              >
                <span className="font-bold text-stone-800 text-lg">{faq.q}</span>
                <ChevronRight className={`w-5 h-5 text-rose-500 transition-transform duration-300 ${activeIndex === i ? 'rotate-90' : ''}`} />
              </button>
              <motion.div
                initial={false}
                animate={{ height: activeIndex === i ? 'auto' : 0, opacity: activeIndex === i ? 1 : 0 }}
                className="overflow-hidden"
              >
                <div className="px-8 pb-6 text-stone-600 leading-relaxed border-t border-rose-50 pt-4">
                  {faq.a}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Relaxation = () => (
  <section id="relaxation" className="py-24 bg-rose-100/30">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-2 lg:order-1"
        >
          <h2 className="text-4xl font-serif font-bold text-stone-900 mb-6 flex items-center gap-3">
            <Sparkles className="text-rose-500 w-8 h-8" />
            O Poder do Relaxamento
          </h2>
          <p className="text-lg text-stone-600 mb-6 leading-relaxed">
            No Yoga, o relaxamento final (Savasana) é tão importante quanto as posturas físicas. 
            É o momento em que o corpo integra os benefícios da prática e a mente encontra o silêncio absoluto.
          </p>
          <div className="space-y-4">
            {[
              "Redução profunda do estresse e ansiedade",
              "Melhora na qualidade do sono",
              "Equilíbrio do sistema nervoso",
              "Restauração da energia vital (Prana)"
            ].map((benefit, i) => (
              <div key={i} className="flex items-center gap-3 text-stone-700">
                <div className="w-2 h-2 bg-rose-400 rounded-full"></div>
                <p className="font-medium">{benefit}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-stone-600 italic">
            "A flor de lótus floresce na lama, lembrando-nos que a paz pode ser encontrada mesmo nos momentos mais desafiadores."
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-1 lg:order-2 relative"
        >
          <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
            <img
              src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000"
              alt="Flor de Lótus"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -top-6 -left-6 w-24 h-24 bg-rose-200 rounded-full blur-2xl opacity-60 animate-pulse"></div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-rose-200 rounded-full blur-3xl opacity-60 animate-pulse"></div>
        </motion.div>
      </div>
    </div>
  </section>
);

const Schedule = () => {
  const times = [
    { day: "Segunda", morning: "07:30 - 08:30", evening: "18:30 - 19:30" },
    { day: "Terça", morning: "08:00 - 09:00", evening: "19:00 - 20:00" },
    { day: "Quarta", morning: "07:30 - 08:30", evening: "18:30 - 19:30" },
    { day: "Quinta", morning: "08:00 - 09:00", evening: "19:00 - 20:00" },
    { day: "Sexta", morning: "07:30 - 08:30", evening: "—" },
  ];

  return (
    <section id="schedule" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-stone-900 rounded-[3rem] overflow-hidden shadow-2xl">
          <div className="grid lg:grid-cols-2">
            <div className="p-12 lg:p-20">
              <h2 className="text-4xl font-serif font-bold text-white mb-8">Horários das Aulas</h2>
              <div className="space-y-6">
                {times.map((t) => (
                  <div key={t.day} className="flex justify-between items-center border-b border-stone-800 pb-4">
                    <span className="text-stone-400 font-medium">{t.day}</span>
                    <div className="text-right">
                      <p className="text-white font-medium">{t.morning}</p>
                      <p className="text-stone-500 text-sm">{t.evening}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-64 lg:h-auto">
              <img
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=1000"
                alt="Meditation"
                className="w-full h-full object-cover opacity-60"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
                <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20">
                  <Clock className="w-10 h-10 text-rose-400 mx-auto mb-4" />
                  <p className="text-white text-xl font-serif italic">
                    "O Yoga é a jornada do si mesmo, através do si mesmo, para o si mesmo."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contact" className="py-24 bg-rose-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl font-serif font-bold text-stone-900 mb-6">Agende sua Aula</h2>
          <p className="text-lg text-stone-600 mb-10">
            Preencha os dados abaixo para agendar sua aula experimental ou tirar dúvidas.
          </p>
          
          <div className="space-y-8">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm text-rose-500">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-stone-500 font-medium uppercase tracking-widest">WhatsApp</p>
                <p className="text-xl font-bold text-stone-900">(19) 99999-9999</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm text-rose-500">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-stone-500 font-medium uppercase tracking-widest">Localização</p>
                <p className="text-xl font-bold text-stone-900">Santa Rita do Passa Quatro, SP</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-rose-200/30 border border-rose-100">
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-1">Nome Completo</label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition-all"
                placeholder="Seu nome"
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-1">E-mail</label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition-all"
                  placeholder="seu@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-1">Telefone (WhatsApp)</label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition-all"
                  placeholder="(00) 00000-0000"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-1">Aula de Interesse</label>
              <select className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition-all bg-white">
                <option>Yoga para Iniciantes</option>
                <option>Vinyasa Flow</option>
                <option>Yoga Restaurativo</option>
                <option>Aula Particular</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-1">Mensagem Adicional</label>
              <textarea
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition-all"
                placeholder="Alguma observação ou dúvida?"
              ></textarea>
            </div>
            <button type="submit" className="w-full py-4 bg-rose-500 text-white font-bold rounded-xl hover:bg-rose-600 transition-all shadow-lg shadow-rose-100">
              Solicitar Agendamento
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 bg-white border-t border-rose-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div className="flex items-center justify-center gap-2 mb-6">
        <Leaf className="text-rose-500 w-6 h-6" />
        <span className="text-xl font-serif font-semibold text-stone-800">
          Amanda Leme Yoga
        </span>
      </div>
      <p className="text-stone-500 mb-8">
        © {new Date().getFullYear()} Amanda Leme Yoga. Todos os direitos reservados.
      </p>
      <div className="flex justify-center space-x-6">
        <a href="#" className="text-stone-400 hover:text-rose-500 transition-colors">
          <Instagram className="w-6 h-6" />
        </a>
        <a href="#" className="text-stone-400 hover:text-rose-500 transition-colors">
          <Phone className="w-6 h-6" />
        </a>
      </div>
    </div>
  </footer>
);

const FloatingWhatsApp = () => (
  <motion.a
    href="https://wa.me/5519999999999"
    target="_blank"
    rel="noopener noreferrer"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    whileHover={{ scale: 1.1 }}
    className="fixed bottom-8 right-8 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl flex items-center justify-center hover:bg-green-600 transition-colors group"
  >
    <MessageCircle className="w-8 h-8" />
    <span className="absolute right-full mr-4 bg-white text-stone-800 px-4 py-2 rounded-xl shadow-lg font-bold text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
      Agende pelo WhatsApp
    </span>
  </motion.a>
);

const GaneshaHeader = () => (
  <section className="pt-24 pb-12 bg-rose-50 flex flex-col items-center justify-center border-b border-rose-100">
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="text-center"
    >
      <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden shadow-2xl border-4 border-white mb-6 mx-auto">
        <img
          src="https://images.unsplash.com/photo-1567591414240-e07936306691?auto=format&fit=crop&q=80&w=800"
          alt="Lord Ganesha"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      <h2 className="text-2xl font-serif italic text-rose-800">Om Gam Ganapataye Namaha</h2>
      <p className="text-sm text-rose-500 uppercase tracking-widest mt-2">Remover de Obstáculos • Início de Jornadas</p>
    </motion.div>
  </section>
);

export default function App() {
  return (
    <div className="min-h-screen bg-rose-50 font-sans text-stone-900 selection:bg-rose-100 selection:text-rose-900">
      <Navbar />
      <main>
        <GaneshaHeader />
        <Hero />
        <About />
        <Classes />
        <YoutubeMantra />
        <Testimonials />
        <FAQ />
        <Relaxation />
        <Schedule />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
