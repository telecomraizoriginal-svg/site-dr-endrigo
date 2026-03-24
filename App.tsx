/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef } from 'react';
import { 
  Instagram, 
  Menu, 
  X, 
  ChevronRight, 
  GraduationCap, 
  Check, 
  Plus, 
  Minus, 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle,
  Calendar,
  Heart,
  Stethoscope,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MedicalBackground } from './components/MedicalBackground';

const KidneyIcon = ({ className = "", size = 24, strokeWidth = 1.5 }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth={strokeWidth} 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M18 12c0 4.5-3.5 7-7.5 7-4.5 0-5.5-3-3-4.5 2-1.2 2-3.8 0-5C5 8 6 5 10.5 5 14.5 5 18 7.5 18 12z" />
    <path d="M9.5 12h3" opacity="0.4" />
    <path d="M9.5 10.5c1.5 0 2-1 3-2" opacity="0.4" />
    <path d="M9.5 13.5c1.5 0 2 1 3 2" opacity="0.4" />
  </svg>
);

const SERVICES = [
  {
    id: '01',
    title: 'Consulta Nefrológica',
    description: 'Avaliação completa da função renal com diagnóstico preciso e plano de tratamento personalizado.'
  },
  {
    id: '02',
    title: 'Acompanhamento de Doença Renal Crônica',
    description: 'Monitoramento contínuo para preservar a função dos rins e retardar a progressão da doença.'
  },
  {
    id: '03',
    title: 'Tratamento de Hipertensão Arterial',
    description: 'Controle da pressão alta com foco na proteção renal e cardiovascular.'
  },
  {
    id: '04',
    title: 'Hemodiálise',
    description: 'Terapia renal substitutiva com equipe especializada e estrutura moderna.'
  },
  {
    id: '05',
    title: 'Acompanhamento Pré e Pós-Transplante Renal',
    description: 'Preparação e cuidados contínuos para pacientes candidatos ou transplantados.'
  },
  {
    id: '06',
    title: 'Tratamento de Infecções Urinárias de Repetição',
    description: 'Investigação e tratamento de infecções recorrentes do trato urinário.'
  },
  {
    id: '07',
    title: 'Avaliação de Alterações Urinárias',
    description: 'Investigação de sangue na urina, proteína na urina e outras alterações laboratoriais.'
  }
];

const FAQS = [
  {
    question: 'Quais são os sinais de que meus rins podem não estar funcionando bem?',
    answer: 'Os principais sinais incluem inchaço nas pernas e rosto, urina espumosa, alteração na cor ou quantidade de urina, cansaço excessivo, náuseas e pressão alta de difícil controle. Muitas vezes a doença renal é silenciosa, por isso exames de rotina são fundamentais.'
  },
  {
    question: 'Com que frequência devo fazer exames para avaliar meus rins?',
    answer: 'Pessoas com fatores de risco como diabetes, hipertensão, histórico familiar de doença renal ou acima de 60 anos devem fazer exames anuais. Para quem já tem alteração renal, o acompanhamento é mais frequente, conforme orientação médica.'
  },
  {
    question: 'A doença renal crônica tem cura?',
    answer: 'A doença renal crônica não tem cura, mas pode ser controlada. Com tratamento adequado, é possível retardar sua progressão, preservar a função renal por mais tempo e manter qualidade de vida. O diagnóstico precoce faz toda a diferença.'
  },
  {
    question: 'Quando a hemodiálise se torna necessária?',
    answer: 'A hemodiálise é indicada quando os rins perdem grande parte de sua capacidade de filtração (geralmente abaixo de 10-15% da função normal) e não conseguem mais eliminar toxinas e líquidos adequadamente. A decisão é individualizada para cada paciente.'
  },
  {
    question: 'O que posso fazer para proteger meus rins?',
    answer: 'Mantenha a pressão arterial e a glicemia controladas, beba água regularmente, evite o uso excessivo de anti-inflamatórios e medicamentos sem prescrição, não fume, mantenha peso saudável e faça acompanhamento médico regular.'
  }
];

import KidneyRiskCalculator from './components/KidneyRiskCalculator';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState('home');
  const [activeService, setActiveService] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Simple scroll spy
      const sections = ['home', 'sobre', 'servicos', 'faq', 'contato'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    const animatedClasses = [
      '.fade-up', 
      '.float-load-down',
      '.fade-right', 
      '.scale-up', 
      '.reveal-container', 
      '.timeline-line', 
      '.timeline-dot-pulse',
      '.about-base-panel',
      '.about-floating-card',
      '.underline-expand',
      '.stagger-p',
      '.scale-fade-quote',
      '.premium-overlay-card',
      '.formation-card-premium'
    ];
    
    animatedClasses.forEach(cls => {
      document.querySelectorAll(cls).forEach(el => observer.observe(el));
    });

    // Parallax effect for the photo
    const handleParallax = () => {
      const photo = document.querySelector('.parallax-photo') as HTMLElement;
      if (photo) {
        const scrolled = window.scrollY;
        const rect = photo.getBoundingClientRect();
        const offset = rect.top + scrolled;
        const speed = 0.1;
        const yPos = (scrolled - offset) * speed;
        photo.style.transform = `translateY(${yPos}px)`;
      }
    };

    window.addEventListener('scroll', handleParallax);

    // Hero elements immediate activation
    setTimeout(() => {
      document.querySelectorAll('#home .fade-up').forEach(el => el.classList.add('visible'));
    }, 100);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const whatsappUrl = "https://wa.me/5567366844442?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta%20com%20o%20Dr.%20Endrigo.";

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Quem Sou', href: '#sobre', id: 'sobre' },
    { name: 'Serviços', href: '#servicos', id: 'servicos' },
    { name: 'Perguntas', href: '#faq', id: 'faq' },
    { name: 'Agendar', href: whatsappUrl, id: 'contato', isExternal: true },
  ];

  const WhatsAppIcon = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  );

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Header */}
      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="logo">
          <span className="logo-nome">Dr. Endrigo Donadi</span>
          <span className="logo-subtitulo">MÉDICO NEFROLOGISTA • PARANAÍBA, MS</span>
        </div>

        <nav className="header-nav hidden md:flex">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              className={activeSection === link.id ? 'active' : ''}
              {...(link.isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center justify-end header-right-desktop">
          <a 
            href="https://www.instagram.com/endrigodonadi/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="header-instagram"
          >
            <Instagram />
          </a>
        </div>

        <button 
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(true)}
        >
          <Menu size={24} />
        </button>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.4 }}
            className="fixed inset-0 z-[60] bg-principal flex flex-col items-center justify-center p-10"
          >
            <button 
              className="absolute top-8 right-8 text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              <X size={32} />
            </button>
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name}
                  href={link.href}
                  className="serif text-3xl text-white hover:text-accent-light transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                  {...(link.isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="hero hero-desktop-fix">
        <div className="hero-content hero-text-container">
          <span className="hero-tag float-load-down">
            DR. ENDRIGO DONADI | CRM-MS 5350
          </span>
          <h1 className="hero-title float-load-down" style={{ transitionDelay: '0.1s' }}>
            Cuidando da saúde dos seus rins com excelência e humanização.
          </h1>
          <p className="hero-subtitle float-load-down" style={{ transitionDelay: '0.2s' }}>
            Mais de 20 anos unindo conhecimento técnico, atenção e respeito ao paciente.
          </p>
          <div className="hero-btn-wrapper float-load-down" style={{ transitionDelay: '0.3s' }}>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hero-btn hero-btn-neon">
              Marcar Consulta
              <WhatsAppIcon size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="py-6 bg-fundo-alt border-y border-borda overflow-hidden whitespace-nowrap">
        <div className="animate-marquee">
          {[1, 2].map((i) => (
            <div key={i} className="flex items-center gap-8 px-4">
              <span className="serif italic text-lg text-texto-suave">Nefrologia</span>
              <div className="w-1.5 h-1.5 rounded-full bg-secundaria"></div>
              <span className="serif italic text-lg text-texto-suave">Clínica Médica</span>
              <div className="w-1.5 h-1.5 rounded-full bg-secundaria"></div>
              <span className="serif italic text-lg text-texto-suave">Hemodiálise</span>
              <div className="w-1.5 h-1.5 rounded-full bg-secundaria"></div>
              <span className="serif italic text-lg text-texto-suave">Doença Renal Crônica</span>
              <div className="w-1.5 h-1.5 rounded-full bg-secundaria"></div>
              <span className="serif italic text-lg text-texto-suave">Hipertensão</span>
              <div className="w-1.5 h-1.5 rounded-full bg-secundaria"></div>
              <span className="serif italic text-lg text-texto-suave">Transplante Renal</span>
              <div className="w-1.5 h-1.5 rounded-full bg-secundaria"></div>
              <span className="serif italic text-lg text-texto-suave">Sociedade Brasileira de Nefrologia</span>
              <div className="w-1.5 h-1.5 rounded-full bg-secundaria"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 1: Hero "Sobre o Doutor" - Ridd-Style Overlapping Architecture */}
      <section id="sobre" className="relative py-24 md:py-32 bg-white overflow-hidden">
        <div className="about-composition-wrapper">
          
          {/* The Large Background Panel (The "Base") */}
          <div className="about-base-panel">
            <div className="about-content-right">
              <div className="space-y-10">
                <div className="space-y-6">
                  <span className="underline-expand text-[11px] uppercase tracking-[0.5em] text-principal font-bold block">
                    CONHEÇA O ESPECIALISTA
                  </span>
                  <h2 className="serif text-4xl md:text-5xl lg:text-6xl font-bold text-texto leading-[1.15] tracking-tight">
                    Prazer, sou o <br />
                    <span className="text-principal">Dr. Endrigo Donadi</span>
                  </h2>
                </div>

                <div className="space-y-8 text-texto-suave text-base md:text-lg font-light leading-[1.9] max-w-[620px]">
                  <p className="stagger-p" style={{ transitionDelay: '0.15s' }}>
                    Sou o Dr. Endrigo Donadi, médico nefrologista com mais de 20 anos de dedicação à saúde renal. Minha paixão pela Nefrologia nasceu da possibilidade de acompanhar pacientes ao longo de toda a jornada — do diagnóstico ao tratamento — construindo vínculos de confiança e cuidado contínuo.
                  </p>
                  <p className="stagger-p" style={{ transitionDelay: '0.3s' }}>
                    Formado em Medicina pela Universidade do Oeste Paulista em 2001, obtive o Título de Especialista em Nefrologia pela Associação Médica Brasileira e Sociedade Brasileira de Nefrologia em 2006. Atuo no INEPAR - Instituto de Nefrologia de Paranaíba, onde ofereço atendimento completo em nefrologia clínica e terapia renal substitutiva.
                  </p>
                  <p className="stagger-p" style={{ transitionDelay: '0.45s' }}>
                    Acredito que cada paciente é único e merece um atendimento humanizado, com escuta atenta e explicações claras sobre sua condição. Meu compromisso é oferecer medicina de excelência aliada ao acolhimento, porque cuidar dos rins é cuidar da vida como um todo.
                  </p>
                </div>

                <blockquote className="scale-fade-quote serif italic text-xl md:text-2xl text-principal border-l-4 border-secundaria pl-8 py-4" style={{ transitionDelay: '0.7s' }}>
                  "Cuidar dos rins é cuidar da vida — com atenção, ciência e humanização em cada consulta."
                </blockquote>
              </div>
            </div>
          </div>

          {/* The Overlapping Image Card (Floating in front) */}
          <div className="about-floating-card float-load-down">
            <div className="about-card-inner neon-grid-container">
              <img 
                src="https://drive.google.com/thumbnail?id=1clwubnF44wWLkyW6pc8sdSBoyV5afNrS&sz=w1000" 
                alt="Dr. Endrigo Donadi"
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Premium Overlay Card */}
            <div className="premium-overlay-card float-load-down" style={{ transitionDelay: '0.5s' }}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-principal/10 flex items-center justify-center text-principal">
                  <Stethoscope size={24} />
                </div>
                <div>
                  <p className="text-principal font-bold text-xs uppercase tracking-widest">Dr. Endrigo Donadi</p>
                  <p className="serif text-xl font-bold text-texto">MÉDICO NEFROLOGISTA</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Transition Element */}
      <div className="h-[120px] w-full bg-gradient-to-b from-white to-fundo-alt flex items-center justify-center relative z-10">
        <div className="w-full max-w-4xl px-6 flex items-center gap-4">
          <div className="h-[1px] flex-grow bg-principal/20"></div>
          <div className="w-3 h-3 rotate-45 border border-principal/40 bg-white"></div>
          <div className="h-[1px] flex-grow bg-principal/20"></div>
        </div>
      </div>

      {/* Section 2: Formação & Diferenciais */}
      <section className="py-24 md:py-32 section-premium-bg relative overflow-hidden">
        <MedicalBackground />
        
        <div className="container mx-auto px-6 relative z-30">
          <div className="grid lg:grid-cols-2 gap-24 lg:gap-40">
            {/* Column 1: Formação Acadêmica (Cards) */}
            <div className="space-y-16">
              <div className="float-load-down">
                <h3 className="serif text-3xl md:text-4xl font-bold text-texto mb-6 flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-white shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex items-center justify-center text-principal">
                    <GraduationCap size={28} />
                  </div>
                  Formação Acadêmica
                </h3>
                <p className="text-texto-suave text-base max-w-md">Uma trajetória de dedicação e especialização contínua para oferecer o melhor tratamento.</p>
              </div>

              <div className="space-y-8">
                {[
                  { year: '2001', title: 'Graduação em Medicina', institution: 'Universidade do Oeste Paulista — UNOESTE' },
                  { year: '2006', title: 'Título de Especialista em Nefrologia', institution: 'AMB / Sociedade Brasileira de Nefrologia (SBN)' },
                  { year: 'Contínuo', title: 'Especialização em Clínica Médica', institution: 'Foco em diagnóstico e tratamento integral' }
                ].map((item, idx) => (
                  <div 
                    key={idx} 
                    className="formation-card-premium float-load-down" 
                    style={{ transitionDelay: `${0.2 * idx}s` }}
                    onMouseMove={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const x = ((e.clientX - rect.left) / rect.width) * 100;
                      const y = ((e.clientY - rect.top) / rect.height) * 100;
                      e.currentTarget.style.setProperty('--mouse-x', `${x}%`);
                      e.currentTarget.style.setProperty('--mouse-y', `${y}%`);
                    }}
                  >
                    <span className="text-principal font-bold text-xs tracking-[0.3em] uppercase mb-4 block">
                      {item.year}
                    </span>
                    <h4 className="serif text-2xl font-bold text-texto mb-2">{item.title}</h4>
                    <p className="text-base text-texto-suave leading-relaxed">{item.institution}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2: Diferenciais */}
            <div className="space-y-16">
              <div className="fade-up" style={{ transitionDelay: '0.3s' }}>
                <h3 className="serif text-3xl md:text-4xl font-bold text-texto mb-6 flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-white shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex items-center justify-center text-principal">
                    <Check size={28} />
                  </div>
                  Diferenciais
                </h3>
                <p className="text-texto-suave text-base max-w-md">O que torna o atendimento do Dr. Endrigo uma referência em nefrologia na região.</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-8">
                {[
                  { icon: Calendar, title: '20+ Anos de Experiência', desc: 'Duas décadas dedicadas exclusivamente ao cuidado renal.' },
                  { icon: Heart, title: 'Atendimento Humanizado', desc: 'Foco total no acolhimento e na escuta ativa do paciente.' },
                  { icon: Stethoscope, title: 'Estrutura Completa', desc: 'Suporte integral para hemodiálise e tratamentos complexos.' },
                  { icon: Search, title: 'Foco em Prevenção', desc: 'Diagnóstico precoce para preservar a função renal ao máximo.' }
                ].map((item, idx) => (
                  <div 
                    key={idx} 
                    className="premium-card p-10 rounded-3xl scale-up"
                    style={{ transitionDelay: `${0.4 + (0.1 * idx)}s` }}
                  >
                    <div className="w-14 h-14 rounded-full bg-principal/5 flex items-center justify-center text-principal mb-8 shadow-inner">
                      <item.icon size={24} className="icon-micro-anim" />
                    </div>
                    <h4 className="serif text-xl font-bold text-texto mb-4">{item.title}</h4>
                    <p className="text-sm leading-relaxed text-texto-suave">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section 
        id="servicos" 
        className="py-24 md:py-32 bg-fundo-alt relative"
      >
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-20">
            <span className="text-[10px] uppercase tracking-[0.3em] text-accent-light font-bold mb-4 block float-load-down">
              ÁREAS DE ATUAÇÃO
            </span>
            <h2 className="serif text-4xl md:text-5xl font-bold text-texto mb-6 float-load-down" style={{ transitionDelay: '0.1s' }}>
              Serviços Especializados
            </h2>
            <p className="text-texto-suave float-load-down" style={{ transitionDelay: '0.2s' }}>
              Atendimento completo em nefrologia clínica e terapia renal substitutiva com tecnologia de ponta e cuidado humanizado.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-[1100px] mx-auto mb-20">
            {SERVICES.filter(s => s.id !== '07').map((service, idx) => (
              <div 
                key={service.id}
                className={`float-load-down ${
                  idx === SERVICES.filter(s => s.id !== '07').length - 1 && SERVICES.filter(s => s.id !== '07').length % 2 !== 0 ? 'md:col-span-2 md:max-w-[534px] md:mx-auto' : ''
                }`}
                style={{ transitionDelay: `${0.1 * (idx % 4)}s` }}
              >
                <div
                  onClick={() => setActiveService(activeService === service.id ? null : service.id)}
                  className={`service-card relative p-10 rounded-[20px] shadow-sm cursor-pointer transition-all duration-500 border-2 bg-principal/95 h-full ${
                    activeService === service.id 
                      ? 'border-secundaria shadow-[0_0_25px_rgba(96,165,250,0.6)]' 
                      : 'border-white/5'
                  }`}
                >
                  <div className="relative z-10">
                    <span className={`serif text-5xl font-bold transition-colors duration-500 block mb-6 ${activeService === service.id ? 'text-secundaria/40' : 'text-white/10'}`}>
                      {service.id}
                    </span>
                    
                    <h3 className={`serif text-2xl font-bold text-white mb-4 transition-colors duration-500 ${activeService === service.id ? 'text-destaque' : ''}`}>
                      {service.title}
                    </h3>
                    
                    <div className={`h-[1px] bg-secundaria mb-6 transition-all duration-500 ${activeService === service.id ? 'w-16' : 'w-10'}`}></div>
                    
                    <div className={`transition-all duration-700 overflow-hidden ${activeService === service.id ? 'max-h-40 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                      <p className="text-texto-escuro-sec text-sm leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center fade-up">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
              Agendar Avaliação
            </a>
          </div>
        </div>
      </section>

      {/* Calculadora de Risco Renal */}
      <KidneyRiskCalculator />

      {/* FAQ Section */}
      <section id="faq" className="py-32 md:py-40 bg-fundo-alt">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-20">
            <div className="w-[1px] h-10 bg-secundaria/30 mx-auto mb-6"></div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-accent-light font-bold mb-4 block fade-up">
              TIRE SUAS DÚVIDAS
            </span>
            <h2 className="serif text-5xl md:text-6xl font-light text-texto fade-up" style={{ transitionDelay: '0.1s' }}>
              Perguntas <em className="italic">e</em> Respostas
            </h2>
          </div>

          <div className="max-w-[900px] mx-auto relative pt-20 pb-32">
            <div className="flex flex-col">
              {FAQS.map((faq, idx) => {
                const isActive = activeFaq === idx;
                
                return (
                  <motion.div 
                    key={idx}
                    layout
                    initial={false}
                    className={`relative w-full rounded-[32px] bg-white border transition-all duration-500 cursor-pointer overflow-hidden ${
                      idx === 0 ? 'mt-0' : '-mt-6 md:-mt-8'
                    } ${
                      isActive 
                        ? 'shadow-[0_20px_60px_rgba(0,0,0,0.12)] border-secundaria/30 -translate-y-12' 
                        : 'shadow-[0_4px_20px_rgba(0,0,0,0.03)] border-white hover:border-secundaria/10 hover:-translate-y-1'
                    }`}
                    style={{ 
                      scale: isActive ? 1.03 : 1,
                      zIndex: isActive ? 50 : idx
                    }}
                    onClick={() => toggleFaq(idx)}
                  >
                    <div className="p-8 md:p-10">
                      <div className="flex items-center justify-between gap-6">
                        <div className="flex items-center gap-6">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
                            isActive ? 'bg-principal text-white rotate-[360deg]' : 'bg-fundo-alt text-secundaria'
                          }`}>
                            <KidneyIcon size={22} strokeWidth={1.5} className={isActive ? '' : 'opacity-80'} />
                          </div>
                          <h3 className={`serif text-xl md:text-2xl font-medium transition-colors duration-500 ${
                            isActive ? 'text-principal' : 'text-texto'
                          }`}>
                            {faq.question}
                          </h3>
                        </div>
                        <div className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-500 ${
                          isActive ? 'border-principal text-principal' : 'border-texto/10 text-texto/40'
                        }`}>
                          {isActive ? <Minus size={18} /> : <Plus size={18} />}
                        </div>
                      </div>

                      <AnimatePresence>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] }}
                          >
                            <div className="pt-8 mt-8 border-t border-fundo-alt">
                              <p className="text-texto-suave text-lg leading-relaxed max-w-2xl">
                                {faq.answer}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-24 md:py-32 bg-fundo">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-20 max-w-[1200px] mx-auto">
            <div className="w-full md:w-[40%]">
              <span className="text-[10px] uppercase tracking-[0.3em] text-accent-light font-bold mb-4 block fade-up">
                ENTRE EM CONTATO
              </span>
              <h2 className="serif text-4xl md:text-5xl font-bold text-texto mb-8 fade-up" style={{ transitionDelay: '0.1s' }}>
                Vamos cuidar da saúde dos seus rins?
              </h2>
              <p className="text-texto-suave mb-12 fade-up" style={{ transitionDelay: '0.2s' }}>
                Agende sua consulta ou avaliação no INEPAR. Estamos prontos para oferecer o melhor atendimento em nefrologia.
              </p>

              <div className="space-y-8 mb-12">
                {[
                  { icon: <MapPin size={20} />, label: 'Endereço', value: 'Rua Selma Martins de Oliveira, 335 — Jardim Ipê Branco I, Paranaíba/MS' },
                  { icon: <Phone size={20} />, label: 'Telefone', value: '(67) 3668-4442' },
                  { icon: <Instagram size={20} />, label: 'Instagram', value: '@endrigodonadi' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-5 fade-up" style={{ transitionDelay: `${0.3 + idx * 0.1}s` }}>
                    <div className="w-12 h-12 rounded-full bg-white border border-borda flex items-center justify-center text-secundaria flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-texto-suave font-bold block mb-1">
                        {item.label}
                      </span>
                      <span className="text-texto font-medium">
                        {item.value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-5 rounded-full font-bold shadow-lg hover:shadow-[#25D366]/40 hover:-translate-y-1 transition-all duration-300 fade-up"
                style={{ transitionDelay: '0.6s' }}
              >
                <MessageCircle size={22} fill="white" /> Agendar pelo WhatsApp
              </a>
            </div>

            <div className="w-full md:w-[60%] fade-up" style={{ transitionDelay: '0.4s' }}>
              <div className="bg-white p-4 rounded-[28px] shadow-lg border border-borda h-full flex flex-col">
                <div className="rounded-[20px] overflow-hidden grow min-h-[350px]">
                  <iframe 
                    src="https://maps.google.com/maps?q=Rua+Selma+Martins+de+Oliveira,+335,+Jardim+Ipe+Branco,+Paranaiba,+MS&t=&z=16&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-full border-0 grayscale-[10%] contrast-[1.05]"
                    allowFullScreen
                    loading="lazy"
                  ></iframe>
                </div>
                <div className="pt-6 px-4 pb-2">
                  <h4 className="serif text-xl font-bold text-texto mb-1">INEPAR - Instituto de Nefrologia de Paranaíba</h4>
                  <p className="text-sm text-texto-suave mb-4">Rua Selma Martins de Oliveira, 335 — Jardim Ipê Branco I, Paranaíba, MS</p>
                  <a 
                    href="https://www.google.com/maps/dir/?api=1&destination=Rua+Selma+Martins+de+Oliveira,+335,+Jardim+Ipe+Branco,+Paranaiba,+MS" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-secundaria text-sm font-bold hover:underline"
                  >
                    Abrir no Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-principal text-white pt-20 pb-8">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-[2fr_1fr_1fr] gap-16 mb-20">
            <div className="space-y-6">
              <div>
                <h3 className="serif text-2xl font-bold mb-1">Dr. Endrigo Donadi</h3>
                <span className="text-[11px] uppercase tracking-[0.2em] text-accent-light font-extrabold">
                  MÉDICO NEFROLOGISTA
                </span>
              </div>
              <p className="text-texto-escuro-sec text-sm leading-relaxed max-w-sm">
                Especialista em saúde renal com mais de 20 anos de experiência. Atendimento humanizado no INEPAR - Instituto de Nefrologia de Paranaíba.
              </p>
              <a 
                href="https://www.instagram.com/endrigodonadi/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-secundaria hover:border-secundaria transition-all duration-300"
              >
                <Instagram size={18} className="text-accent-light" />
              </a>
            </div>

            <div className="flex flex-col items-center md:items-start">
              <span className="text-[10px] uppercase tracking-widest text-accent-light font-bold mb-8">
                Navegação
              </span>
              <nav className="flex flex-col items-center md:items-start gap-4">
                {navLinks.map((link) => (
                  <a key={link.name} href={link.href} className="text-sm text-texto-escuro-sec hover:text-white transition-colors">
                    {link.name}
                  </a>
                ))}
              </nav>
            </div>

            <div className="flex flex-col items-center md:items-start">
              <span className="text-[10px] uppercase tracking-widest text-accent-light font-bold mb-8">
                Informações
              </span>
              <div className="flex flex-col items-center md:items-start gap-4 text-sm text-texto-escuro-sec">
                <span>CRM-MS 5350 | RQE 5044</span>
                <span>Nefrologia • Clínica Médica</span>
                <span>Telefone: (67) 3668-4442</span>
                <span>Paranaíba, MS</span>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-white/40 uppercase tracking-widest">
            <span>© {new Date().getFullYear()} Dr. Endrigo Donadi. Todos os direitos reservados.</span>
            <span>Desenvolvido com cuidado.</span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <div className={`fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[100] group transition-all duration-500 ${activeSection === 'home' ? 'opacity-0 pointer-events-none translate-y-10 md:opacity-100 md:pointer-events-auto md:translate-y-0' : 'opacity-100 translate-y-0'}`}>
        <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 opacity-0 translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none">
          <div className="bg-white px-4 py-3 rounded-xl shadow-xl border border-borda whitespace-nowrap flex items-center gap-3">
            <span className="text-sm font-bold text-texto">Agende sua consulta</span>
            <div className="relative w-2 h-2 rounded-full bg-[#25D366] pulse-dot"></div>
          </div>
        </div>
        <a 
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-[50px] h-[50px] md:w-[60px] md:h-[60px] bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)] hover:shadow-[0_12px_32px_rgba(37,211,102,0.6)] hover:-translate-y-1 hover:scale-105 transition-all duration-300"
        >
          <WhatsAppIcon className="w-6 h-6 md:w-8 md:h-8" />
        </a>
      </div>
    </div>
  );
}
