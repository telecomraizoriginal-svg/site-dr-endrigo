@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap');
@import "tailwindcss";

@theme {
  --color-principal: #1a2e4a;
  --color-secundaria: #2B4FBA;
  --color-destaque: #60A5FA;
  --color-accent-light: #BFDBFE;
  --color-accent-medium: #3B6EDB;
  --color-fundo: #FFFFFF;
  --color-fundo-alt: #f7f7f5;
  --color-fundo-card: #FFFFFF;
  --color-texto: #2d2d2d;
  --color-texto-suave: #555566;
  --color-texto-discreto: #555566;
  --color-texto-escuro-sec: #E2E8F0;
  --color-borda: #E2E6EF;

  --font-serif: 'Cormorant Garamond', Georgia, serif;
  --font-sans: 'DM Sans', system-ui, sans-serif;
}

@layer base {
  h1, h2, h3, h4, .serif {
    @apply font-serif;
  }
}

@layer components {
  /* Floating Load Animation (Top to Bottom) */
  .float-load-down {
    @apply opacity-0 -translate-y-10 transition-all duration-1000 ease-out;
  }
  .float-load-down.visible {
    @apply opacity-100 translate-y-0;
  }

  /* Neon Grid Effect */
  .neon-grid-container {
    @apply relative overflow-hidden rounded-[40px];
  }
  .neon-grid-container::after {
    content: '';
    @apply absolute inset-0 opacity-0 transition-opacity duration-500 pointer-events-none z-10;
    background-image: 
      linear-gradient(to right, rgba(96, 165, 250, 0.2) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(96, 165, 250, 0.2) 1px, transparent 1px);
    background-size: 30px 30px;
  }
  .neon-grid-container:hover::after {
    @apply opacity-100;
  }

  /* Premium Card Overlay */
  .premium-overlay-card {
    @apply absolute -bottom-6 left-1/2 -translate-x-1/2 w-[85%] bg-white/90 backdrop-blur-xl p-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/50 transition-all duration-500 z-30;
  }
  .premium-overlay-card:hover {
    @apply -translate-y-2 shadow-[0_25px_60px_rgba(43,79,186,0.15)];
  }

  /* Formation Cards with Lighting Effect */
  .formation-card-premium {
    @apply relative bg-white p-10 rounded-[32px] shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-transparent transition-all duration-700 ease-out overflow-hidden;
  }
  .formation-card-premium:hover {
    @apply -translate-y-3 shadow-[0_30px_70px_rgba(43,79,186,0.12)] border-principal/10;
    background: linear-gradient(145deg, #ffffff, #f8fbff);
  }
  .formation-card-premium::after {
    content: '';
    @apply absolute inset-0 opacity-0 transition-opacity duration-500 pointer-events-none;
    background: radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(96, 165, 250, 0.15), transparent 70%);
  }
  .formation-card-premium:hover::after {
    @apply opacity-100;
  }

  /* Hero Contrast & Framing Fix */
  .hero-desktop-fix {
    @apply md:bg-[center_top_15%] md:items-start md:justify-center md:pt-48 md:pb-0;
  }
  .hero-text-container {
    @apply md:text-left md:ml-24 lg:ml-48 md:max-w-3xl;
  }

  .fade-right {
    @apply opacity-0 translate-x-10 transition-all duration-1000 ease-out;
  }
  .fade-right.visible {
    @apply opacity-100 translate-x-0;
  }

  .scale-up {
    @apply opacity-0 scale-95 transition-all duration-700 ease-out;
  }
  .scale-up.visible {
    @apply opacity-100 scale-100;
  }

  /* Reveal Effect */
  .reveal-container {
    position: relative;
    overflow: hidden;
  }
  .reveal-block {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: var(--color-principal);
    z-index: 10;
    transform: translateX(-100%);
  }
  .reveal-container.visible .reveal-block {
    animation: reveal-slide 1.2s cubic-bezier(0.77, 0, 0.175, 1) forwards;
  }
  @keyframes reveal-slide {
    0% { transform: translateX(-100%); }
    50% { transform: translateX(0); }
    100% { transform: translateX(101%); }
  }
  .reveal-container img {
    opacity: 0;
    transition: opacity 0.1s 0.6s;
  }
  .reveal-container.visible img {
    opacity: 1;
  }

  /* Premium Section Background */
  .section-premium-bg {
    @apply relative overflow-hidden bg-fundo-alt;
    background: radial-gradient(circle at 20% 20%, rgba(43, 79, 186, 0.03) 0%, transparent 50%),
                radial-gradient(circle at 80% 80%, rgba(96, 165, 250, 0.03) 0%, transparent 50%),
                var(--color-fundo-alt);
  }
  .section-premium-bg::before {
    content: '';
    @apply absolute inset-0 opacity-[0.03] pointer-events-none;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
  }

  /* Timeline growth */
  .timeline-line {
    @apply absolute left-0 top-0 w-[1px] bg-principal/20 origin-top scale-y-0 transition-transform duration-1000 ease-in-out;
  }
  .timeline-line.visible {
    @apply scale-y-100;
  }

  .timeline-marker {
    @apply absolute -left-[42px] top-1.5 w-6 h-6 rounded-full bg-white border border-principal/20 flex items-center justify-center shadow-sm opacity-0 scale-0 transition-all duration-700;
  }
  .timeline-marker::after {
    content: '';
    @apply w-2 h-2 rounded-full bg-principal;
  }
  .timeline-marker.visible {
    @apply opacity-100 scale-100;
  }
  .timeline-marker.visible::before {
    content: '';
    @apply absolute inset-0 rounded-full border border-principal/40 animate-ping opacity-0;
    animation-delay: 0.8s;
    animation-duration: 2s;
  }

  /* Premium Cards */
  .premium-card {
    @apply relative bg-white/80 backdrop-blur-sm border border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-500 ease-out;
  }
  .premium-card:hover {
    @apply -translate-y-2 bg-white shadow-[0_20px_50px_rgba(43,79,186,0.12)] border-principal/10;
  }
  .premium-card::before {
    content: '';
    @apply absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 pointer-events-none;
    background: radial-gradient(circle at top right, rgba(96, 165, 250, 0.1), transparent 70%);
  }
  .premium-card:hover::before {
    @apply opacity-100;
  }

  .icon-micro-anim {
    @apply transition-transform duration-500 ease-out;
  }
  .premium-card:hover .icon-micro-anim {
    @apply scale-110 rotate-3;
  }

  .timeline-year {
    @apply text-[10px] font-bold tracking-[0.3em] text-principal/60 uppercase mb-3 block transition-all duration-700 opacity-0 translate-x-4;
  }
  .visible .timeline-year {
    @apply opacity-100 translate-x-0;
  }

  .timeline-title {
    @apply font-serif text-2xl md:text-3xl font-bold text-texto mb-3 transition-all duration-700 opacity-0 translate-x-4;
    transition-delay: 0.1s;
  }
  .visible .timeline-title {
    @apply opacity-100 translate-x-0;
  }

  .timeline-desc {
    @apply text-base text-texto-suave leading-relaxed transition-all duration-700 opacity-0 translate-x-4;
    transition-delay: 0.2s;
  }
  .visible .timeline-desc {
    @apply opacity-100 translate-x-0;
  }

  /* Reference-based Overlapping Architecture (Ridd Style) */
  .about-composition-wrapper {
    @apply relative w-full max-w-[1280px] mx-auto px-6 py-12 flex items-center justify-center;
  }

  /* The large background panel (The "Base") */
  .about-base-panel {
    @apply relative w-full md:w-[92%] ml-auto bg-[#f9fafb] border border-gray-100 transition-all duration-1000 ease-out opacity-0 translate-y-10;
    border-radius: 48px;
    box-shadow: 0 20px 50px -15px rgba(0, 0, 0, 0.03);
    min-height: 540px;
    display: flex;
    align-items: center;
  }
  .about-base-panel.visible {
    @apply opacity-100 translate-y-0;
  }

  /* The card that overlaps the left edge */
  .about-floating-card {
    @apply absolute left-6 md:left-0 top-1/2 -translate-y-1/2 z-20 w-[90%] md:w-[38%] transition-all duration-1000 ease-out opacity-0 -translate-x-12;
    transition-delay: 0.2s;
  }
  .about-floating-card.visible {
    @apply opacity-100 translate-x-0;
  }

  .about-card-inner {
    @apply relative overflow-hidden rounded-[40px] shadow-2xl transition-all duration-700;
    box-shadow: 0 40px 80px -20px rgba(0, 0, 0, 0.18);
    aspect-ratio: 4/5;
  }
  
  .about-card-inner:hover {
    @apply -translate-y-2;
    box-shadow: 0 50px 100px -25px rgba(0, 0, 0, 0.22);
  }

  /* Text area inside the panel, pushed to the right */
  .about-content-right {
    @apply w-full md:w-[60%] ml-auto md:pl-16 lg:pl-24 pr-8 md:pr-16 py-16 flex flex-col justify-center;
  }

  @media (max-width: 768px) {
    .about-composition-wrapper {
      @apply flex flex-col-reverse py-12;
    }
    .about-base-panel {
      @apply w-full ml-0 p-0 flex-col mt-0;
      border-radius: 32px;
    }
    .about-floating-card {
      @apply relative left-0 top-0 translate-y-0 w-[85%] mb-8 mx-auto;
    }
    .about-card-inner {
      border-radius: 24px;
    }
    .about-content-right {
      @apply w-full ml-0 pl-8 pr-8 pt-12 pb-12;
    }
  }

  .underline-expand {
    @apply relative inline-block;
  }
  .underline-expand::after {
    content: '';
    @apply absolute -bottom-1 left-0 w-0 h-[1.5px] bg-principal transition-all duration-1000 ease-out;
    transition-delay: 0.6s;
  }
  .about-base-panel.visible .underline-expand::after {
    @apply w-full;
  }

  .stagger-p {
    @apply opacity-0 translate-y-4 transition-all duration-700 ease-out;
  }
  .about-base-panel.visible .stagger-p {
    @apply opacity-100 translate-y-0;
  }

  .scale-fade-quote {
    @apply opacity-0 scale-[0.98] transition-all duration-1000 ease-out;
  }
  .about-base-panel.visible .scale-fade-quote {
    @apply opacity-100 scale-100;
  }

  /* Header */
  .header {
    @apply fixed top-0 left-0 w-full z-[1000] transition-all duration-500 py-8 px-6 md:px-24 lg:px-48 flex items-center;
  }
  .header.scrolled {
    @apply py-4 bg-principal/90 backdrop-blur-md shadow-lg px-6 md:px-20 lg:px-40;
  }

  @media (min-width: 769px) {
    .logo {
      @apply flex-1 flex flex-col items-start;
    }
    .header-nav {
      @apply flex-none;
    }
    .header-right-desktop {
      @apply flex-1 flex justify-end;
    }
  }

  /* Hero Section */
  .hero {
    @apply relative min-h-screen flex flex-col items-center justify-end pb-16 px-6 md:px-24 overflow-hidden bg-principal;
    background-image: url('https://drive.google.com/thumbnail?id=1rqPYZ63b4UKv0PqFu2oMqntT_nwLr9m3&sz=w1920');
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center top;
  }
  .hero::before {
    content: '';
    @apply absolute inset-0 bg-gradient-to-t from-principal via-principal/40 to-transparent z-0;
  }

  .hero-content {
    @apply relative z-10 max-w-4xl mx-auto text-center;
  }

  .hero-tag {
    @apply inline-block text-white/80 text-[10px] md:text-xs font-bold tracking-[0.2em] mb-4 uppercase;
  }

  .hero-title {
    @apply font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-[1.1] tracking-tight;
  }

  .hero-subtitle {
    @apply text-sm md:text-base text-white/80 mb-10 max-w-2xl mx-auto leading-snug font-normal italic;
  }

  .hero-btn {
    @apply inline-flex items-center gap-3 bg-secundaria text-white px-10 py-5 rounded-full font-bold shadow-lg hover:bg-destaque hover:-translate-y-1 transition-all duration-300;
  }

  .hero-btn-neon {
    box-shadow: 0 0 15px rgba(43, 79, 186, 0.6), 0 0 30px rgba(43, 79, 186, 0.4);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }

  .hero-btn-neon:hover {
    box-shadow: 0 0 25px rgba(96, 165, 250, 0.8), 0 0 50px rgba(96, 165, 250, 0.6);
    @apply border-white/40;
  }

  /* Desktop Hero Adjustments */
  @media (min-width: 769px) {
    .hero-tag {
      @apply mb-2 text-[11px] opacity-80; 
    }
    .hero-title {
      @apply mb-2 text-6xl lg:text-[72px] leading-[1.1];
    }
    .hero-subtitle {
      @apply mb-8 text-base opacity-90;
    }
    .hero-btn-wrapper {
      @apply mb-4;
    }
    .hero-content {
      @apply max-w-5xl;
    }
  }

  .btn-outline {
    @apply inline-block px-10 py-4 border-2 border-principal text-principal font-bold rounded-full hover:bg-principal hover:text-white transition-all duration-300;
  }

  /* Logo texto */
  .logo {
    display: flex;
    flex-direction: column;
  }

  .logo-nome {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.45rem;
    font-weight: 700;
    color: #FFFFFF;
    text-shadow: 0 2px 4px rgba(0,0,0,0.3);
  }

  .logo-subtitulo {
    font-family: 'DM Sans', sans-serif;
    font-size: 11px; /* Aumentado para melhor leitura */
    font-weight: 800; /* Peso extra para máximo contraste */
    color: var(--color-accent-light);
    letter-spacing: 2px; /* Espaçamento mais generoso */
    text-transform: uppercase;
    margin-top: 2px;
  }

  /* Menu Glass */
  .header-nav {
    display: flex;
    align-items: center;
    gap: 4px;
    background: rgba(0, 0, 0, 0.2); /* Fundo mais escuro para contraste */
    backdrop-filter: blur(15px);
    -webkit-backdrop-filter: blur(15px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 50px;
    padding: 8px 16px;
  }

  .header-nav a {
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    color: #FFFFFF;
    text-decoration: none;
    padding: 10px 16px;
    border-radius: 25px;
    transition: all 0.3s ease;
    white-space: nowrap;
  }

  .header-nav a:hover,
  .header-nav a.active {
    background: rgba(255, 255, 255, 0.15);
    color: #60A5FA;
  }

  /* Ícone Instagram */
  .header-instagram {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, 0.2);
    color: #FFFFFF;
    transition: all 0.3s ease;
  }

  .header-instagram:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.3);
  }

  .header-instagram svg {
    width: 18px;
    height: 18px;
  }

  /* ===== MOBILE RESPONSIVENESS ===== */
  @media (max-width: 768px) {
    .hero {
      background-image: url('https://drive.google.com/thumbnail?id=1rqPYZ63b4UKv0PqFu2oMqntT_nwLr9m3&sz=w1000');
      background-size: cover;
      background-position: center top; /* Ajusta a foto para mostrar bem o rosto no topo */
      min-height: 100svh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end; /* Empurra todo o conteúdo para a parte inferior */
      padding-top: 0;
      padding-left: 0; /* Reseta o padding do desktop */
      padding-bottom: 40px; /* Espaço do botão para o fim da tela */
    }
    
    /* Overlay mais escuro na base para garantir leitura do texto sobre o jaleco */
    .hero::before {
      background: linear-gradient(
        0deg,
        rgba(10, 30, 55, 0.9) 0%,
        rgba(10, 30, 55, 0.7) 35%,
        rgba(10, 30, 55, 0.3) 65%,
        rgba(10, 30, 55, 0.1) 100%
      );
    }
    
    .hero-content {
      width: 100%;
      max-width: 100%;
      padding: 0 20px;
      margin-top: 0;
      flex: 0 1 auto; /* Não ocupa todo o espaço, apenas o necessário */
      display: flex;
      flex-direction: column;
      text-align: center;
      align-items: center;
    }
    
    .hero-tag {
      margin-bottom: 12px;
      font-size: 11px;
      padding: 4px 12px;
    }
    
    .hero-title {
      font-size: clamp(1.6rem, 7vw, 2rem);
      text-align: center;
      margin-bottom: 12px;
      line-height: 1.2;
    }
    
    .hero-subtitle {
      font-size: 0.95rem;
      text-align: center;
      max-width: 100%;
      margin-bottom: 20px;
      line-height: 1.5;
    }
    
    .hero-btn {
      margin: 0 auto;
      padding: 12px 28px;
      font-size: 14px;
      width: auto;
      min-width: 200px;
    }
    
    /* Header mobile */
    .header {
      padding: 16px 20px;
    }
    
    .header-nav {
      display: none; /* Esconde menu no mobile */
    }
    
    .logo-subtitulo {
      display: none; /* Esconde subtítulo do logo no mobile */
    }
  }

  @media (max-width: 480px) {
    .hero-title {
      font-size: 1.75rem;
    }
    
    .hero-subtitle {
      font-size: 0.95rem;
    }
    
    .hero-btn {
      padding: 14px 28px;
      font-size: 13px;
    }
  }
}

/* Custom animations */
@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

.animate-marquee {
  display: flex;
  animation: marquee 30s linear infinite;
}

/* WhatsApp pulse */
@keyframes pulse-ring {
  0% { transform: scale(0.33); }
  80%, 100% { opacity: 0; }
}

.pulse-dot::before {
  content: '';
  position: absolute;
  display: block;
  width: 300%;
  height: 300%;
  box-sizing: border-box;
  margin-left: -100%;
  margin-top: -100%;
  border-radius: 45px;
  background-color: #25D366;
  animation: pulse-ring 1.25s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
}
