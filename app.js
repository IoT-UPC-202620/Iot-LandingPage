// ── TRANSLATIONS (embedded for file:// protocol support) ──
const TRANSLATIONS = {
  es: {
    nav: { features: "Funciones", segments: "Para quién", how: "Cómo funciona", showcase: "La app", video: "Video", testimonials: "Testimonios", pricing: "Planes", team: "Equipo", login: "Ingresar", cta: "Empieza gratis" },
    hero: { title1: "La gestión de tu", title2: "condominio", title3: "finalmente digital", subtitle: "Edifika reemplaza los chats de WhatsApp, las hojas de Excel y los recibos en papel con una plataforma centralizada para administradores y residentes.", cta_primary: "Solicitar demo gratis", cta_ghost: "Ver funciones →" },
    features: { label: "Funcionalidades", title: "Todo lo que necesita tu condominio", subtitle: "Tres módulos clave que reemplazan todas las herramientas dispersas que usas hoy.", payments: { tag: "Más popular", title: "Gestión de Pagos y Deudas", desc: "Consulta tu deuda en tiempo real, registra pagos con comprobante adjunto y olvídate de los cobros informales.", f1: "✓ Historial completo de pagos", f2: "✓ Carga de comprobantes digitales", f3: "✓ Reporte de morosos automático", f4: "✓ Pago en línea con Culqi", f5: "✓ Reportes financieros exportables" }, reservations: { title: "Reserva de Áreas Comunes", desc: "Calendario interactivo con disponibilidad en tiempo real. Sin conflictos, sin llamadas, sin papeles.", f1: "✓ Calendario de disponibilidad", f2: "✓ Reserva en 3 pasos", f3: "✓ Aprobación por el administrador", f4: "✓ Sin reservas duplicadas", f5: "✓ Notificaciones de confirmación" }, communications: { title: "Comunicados Oficiales", desc: "El administrador publica, todos reciben. Sin ruido, sin mensajes perdidos y con confirmación de lectura.", f1: "✓ Comunicados estructurados", f2: "✓ Seguimiento de visualizaciones", f3: "✓ Historial de comunicados", f4: "✓ Notificaciones push", f5: "✓ Canal comunitario moderado" } },
    showcase: { label: "La plataforma", title: "Así se ve Edifika por dentro", subtitle: "Capturas reales del panel que usan los condominios para centralizar pagos, reservas y comunicación. Haz clic en cualquier pantalla para verla completa.", feat_caption: "Finanzas y reportes", finance: "Finanzas y reportes", units: "Unidades y residentes", areas: "Reservas de áreas comunes", wall: "Mural comunitario", rules: "Reglas de uso y tarifas", login: "Acceso seguro", register: "Registro de usuarios" },
    video: { label: "Video", title: "Conoce Edifika en menos de 3 minutos", subtitle: "Mira cómo un administrador gestiona pagos, reservas y comunicados, y cómo un residente accede a las áreas comunes con su tarjeta.", poster: "Video About-the-Product", soon: "El video estará disponible muy pronto." },
    testimonials: { label: "Testimonios", title: "Lo que nos contaron administradores y residentes", subtitle: "Edifika nace de entrevistas con administradores, propietarios e inquilinos de Lima. Estas son algunas de sus palabras.",
      t1: { quote: "\"Imprimir y repartir los avisos de cobranza es lo que más tiempo me quita. Necesito algo simple, no un sistema lleno de módulos que confunda a la junta.\"", role: "Administrador de 15 edificios · Cercado de Lima" },
      t2: { quote: "\"Las luces de los pasadizos pasan encendidas todo el día y el riego depende de que el conserje se acuerde. Quiero verlo y controlarlo desde un solo panel.\"", role: "Administradora de 15 condominios · San Miguel" },
      t3: { quote: "\"Pago por el banco, envío el comprobante por correo y guardo copias en casa por si acaso. Me gustaría ver mi historial y reservar sin trámites.\"", role: "Propietaria · San Miguel" },
      t4: { quote: "\"Registrar visitas y paquetes en una libreta es lento e inseguro. Un acceso inteligente controlado por la administración sería mucho mejor.\"", role: "Residente · San Miguel" } },
    how: { label: "Cómo funciona", title: "En 3 pasos, tu condominio digitalizado", step1: { number: "01", title: "Registra tu edificio", desc: "El administrador crea el perfil del edificio, agrega las unidades y vincula a cada residente con su departamento." }, step2: { number: "02", title: "Invita a tus residentes", desc: "Cada propietario e inquilino crea su cuenta vinculada a su unidad. Acceso inmediato a sus pagos, reservas y comunicados." }, step3: { number: "03", title: "Gestiona desde un solo lugar", desc: "Olvídate de WhatsApp y Excel. Toda la operación del condominio en tu smartphone, disponible 24/7." } },
    segments: { label: "Para quién es Edifika", title: "Diseñado para cada actor del condominio", admin: { title: "Administradores", desc: "Gestiona múltiples edificios desde un panel centralizado. Menos carga operativa, más transparencia.", b1: "Panel de control unificado", b2: "Control de morosos y cobranza", b3: "Reportes financieros en PDF", b4: "Publicación de comunicados", b5: "Aprobación de reservas", quote: "\"Antes usaba Excel y WhatsApp para todo. Ahora gestiono 15 edificios desde un solo lugar.\"", author: "— César, administrador" }, resident: { title: "Propietarios e Inquilinos", desc: "Consulta tu deuda, reserva áreas comunes y mantente informado sin depender del administrador.", b1: "Ver deuda actual en tiempo real", b2: "Pagar en línea con Culqi/Yape", b3: "Historial de pagos propio", b4: "Reservar áreas comunes", b5: "Recibir comunicados al instante", quote: "\"Ya no necesito ir a la oficina del administrador para saber cuánto debo. Todo lo veo en la app.\"", author: "— Andrea, propietaria" } },
    pricing: { label: "Planes", title: "Precios claros, sin sorpresas", subtitle: "Elige el plan que se adapta al tamaño de tu comunidad.", starter: { name: "Básico", price: "150", period: "/mes por edificio", desc: "Ideal para edificios pequeños que inician su digitalización.", f1: "✓ Hasta 20 unidades", f2: "✓ Gestión de pagos y deudas", f3: "✓ Comunicados oficiales", f4: "✓ Reserva de áreas comunes", f5: "✓ Soporte por correo", btn: "Comenzar" }, pro: { name: "Profesional", badge: "Más elegido", price: "300", period: "/mes por edificio", desc: "Para edificios medianos con mayor volumen de operaciones.", f1: "✓ Hasta 60 unidades", f2: "✓ Todo del plan Básico", f3: "✓ Reportes exportables en PDF", f4: "✓ Notificaciones push avanzadas", f5: "✓ Pago en línea con Culqi", f6: "✓ Soporte prioritario", btn: "Comenzar" }, enterprise: { name: "Empresa", price_label: "A medida", desc: "Para administradoras que gestionan múltiples edificios.", f1: "✓ Edificios ilimitados", f2: "✓ Todo del plan Profesional", f3: "✓ Panel multiEdificio", f4: "✓ API de integración", f5: "✓ Onboarding dedicado", f6: "✓ SLA garantizado", btn: "Contactar" } },
    team: { label: "¿Quiénes somos?", title: "Conoce a Condomia", subtitle: "Somos una startup tecnológica peruana que transforma la gestión de comunidades residenciales mediante soluciones digitales accesibles e intuitivas.", mission: "Nuestra Misión", mission_text: "Transformar la gestión de comunidades residenciales mediante soluciones digitales accesibles e intuitivas que centralicen los procesos administrativos, mejoren la comunicación y promuevan la transparencia entre administradores y residentes.", vision: "Nuestra Visión", vision_text: "Convertirnos en la plataforma de referencia para la gestión de condominios en Latinoamérica, siendo el aliado digital de cada comunidad residencial que busca operar con orden, transparencia y confianza.", team_label: "El equipo", team_title: "Construido por estudiantes de Ingeniería de Software", team_sub: "Universidad Peruana de Ciencias Aplicadas · Periodo 202620" },
    cta: { title: "¿Listo para digitalizar tu condominio?", subtitle: "Únete a las comunidades que ya gestionan sus edificios con Edifika. Sin complicaciones, sin contratos largos.", placeholder_name: "Tu nombre", placeholder_email: "Correo electrónico", placeholder_building: "Nombre del edificio o empresa", submit: "Solicitar demo gratuita", success: "¡Gracias! Nos pondremos en contacto contigo muy pronto.", note: "Sin compromisos · Respuesta en 24h" },
    footer: { brand: "Por Condomia · Lima, Perú · 2026", copyright: "© 2026 Condomia. Todos los derechos reservados. · Universidad Peruana de Ciencias Aplicadas", product: "Producto", company: "Empresa", segments_footer: "Segmentos", contact: "Contacto", legal: "Legal", address: "Av. Primavera 2390, Santiago de Surco, Lima" },
    terms: { title: "Términos y condiciones", updated: "Última actualización: 5 de diciembre de 2026", link: "Términos y condiciones", accept: "Acepto los", accept_btn: "Entendido", s1_t: "1. Aceptación de los términos", s1_p: "Al acceder a este sitio web, solicitar una demostración o utilizar la plataforma Edifika, aceptas estos Términos y condiciones. Si no estás de acuerdo con ellos, te pedimos no utilizar el servicio.", s2_t: "2. Descripción del servicio", s2_p: "Edifika es una plataforma digital de Condomia para la gestión de condominios que permite administrar pagos y deudas, reservar áreas comunes, publicar comunicados oficiales y gestionar unidades y residentes.", s3_t: "3. Registro y cuentas de usuario", s3_p: "Para usar la plataforma debes crear una cuenta con información veraz y actualizada. Eres responsable de mantener la confidencialidad de tus credenciales y de toda actividad realizada desde tu cuenta. El administrador del condominio es responsable de vincular correctamente a cada residente con su unidad.", s4_t: "4. Planes, pagos y facturación", s4_p: "Los planes se cobran mensualmente por edificio según las tarifas publicadas en este sitio. Los pagos en línea se procesan a través de pasarelas de terceros (como Culqi o Yape); Edifika no almacena los datos completos de tarjetas. Las tarifas pueden actualizarse previo aviso con al menos 30 días de anticipación.", s5_t: "5. Uso aceptable", s5_p: "Te comprometes a no usar la plataforma para fines ilícitos, publicar contenido ofensivo o falso en el canal comunitario, intentar acceder a cuentas o datos de otros usuarios, ni interferir con el funcionamiento del servicio. Podemos suspender cuentas que incumplan estas reglas.", s6_t: "6. Protección de datos personales", s6_p: "Tratamos tus datos personales conforme a la Ley N.° 29733, Ley de Protección de Datos Personales del Perú, y su reglamento. Usamos tu información únicamente para prestar el servicio, contactarte sobre tu solicitud y mejorar la plataforma. Puedes ejercer tus derechos de acceso, rectificación, cancelación y oposición escribiendo a contacto@edifika.pe.", s7_t: "7. Propiedad intelectual", s7_p: "La marca Edifika, el software, los diseños y los contenidos de este sitio son propiedad de Condomia. No se permite su copia, modificación o distribución sin autorización previa por escrito.", s8_t: "8. Limitación de responsabilidad", s8_p: "Edifika se ofrece «tal cual». Trabajamos para mantener el servicio disponible y seguro, pero no garantizamos que esté libre de interrupciones o errores. Condomia no es responsable por decisiones administrativas del condominio ni por fallas de servicios de terceros.", s9_t: "9. Modificaciones", s9_p: "Podemos actualizar estos términos en cualquier momento. Publicaremos la versión vigente en este sitio indicando la fecha de última actualización. El uso continuado del servicio implica la aceptación de los cambios.", s10_t: "10. Ley aplicable y contacto", s10_p: "Estos términos se rigen por las leyes de la República del Perú. Cualquier controversia será resuelta ante los tribunales de Lima. Para consultas, escríbenos a contacto@edifika.pe." }
  },
  en: {
    nav: { features: "Features", segments: "For Whom", how: "How It Works", showcase: "The App", video: "Video", testimonials: "Testimonials", pricing: "Pricing", team: "Team", login: "Sign in", cta: "Start Free" },
    hero: { title1: "Your building", title2: "management", title3: "finally digital", subtitle: "Edifika replaces WhatsApp chats, Excel spreadsheets, and paper receipts with a centralized platform for administrators and residents.", cta_primary: "Request free demo", cta_ghost: "See features →" },
    features: { label: "Features", title: "Everything your condominium needs", subtitle: "Three key modules that replace all the scattered tools you use today.", payments: { tag: "Most popular", title: "Payment & Debt Management", desc: "Check your debt in real-time, record payments with attached proof, and forget about informal billing.", f1: "✓ Complete payment history", f2: "✓ Digital receipt uploads", f3: "✓ Automatic defaulter reports", f4: "✓ Online payment with Culqi", f5: "✓ Exportable financial reports" }, reservations: { title: "Common Area Reservations", desc: "Interactive calendar with real-time availability. No conflicts, no calls, no paperwork.", f1: "✓ Availability calendar", f2: "✓ Reserve in 3 steps", f3: "✓ Administrator approval", f4: "✓ No duplicate bookings", f5: "✓ Confirmation notifications" }, communications: { title: "Official Communications", desc: "Administrator publishes, everyone receives. No noise, no lost messages, and with read confirmation.", f1: "✓ Structured announcements", f2: "✓ View tracking", f3: "✓ Communication history", f4: "✓ Push notifications", f5: "✓ Moderated community channel" } },
    showcase: { label: "The platform", title: "See Edifika up close", subtitle: "Real screenshots of the dashboard used by condominium boards to centralize payments, bookings and communication. Click any screen to view it full size.", feat_caption: "Finance & reports", finance: "Finance & reports", units: "Units & residents", areas: "Common area bookings", wall: "Community wall", rules: "Usage rules & fees", login: "Secure sign-in", register: "User registration" },
    video: { label: "Video", title: "Discover Edifika in under 3 minutes", subtitle: "See how an administrator manages payments, bookings and announcements, and how a resident enters common areas with their card.", poster: "Video About-the-Product", soon: "The video will be available very soon." },
    testimonials: { label: "Testimonials", title: "What administrators and residents told us", subtitle: "Edifika was born from interviews with administrators, owners and tenants in Lima. These are some of their words.",
      t1: { quote: "\"Printing and handing out payment notices takes most of my time. I need something simple, not a system full of modules that confuses the board.\"", role: "Administrator of 15 buildings · Cercado de Lima" },
      t2: { quote: "\"Hallway lights stay on all day and watering depends on the concierge remembering. I want to see and control it from a single dashboard.\"", role: "Administrator of 15 condominiums · San Miguel" },
      t3: { quote: "\"I pay at the bank, email the receipt and keep copies at home just in case. I would like to see my history and book without paperwork.\"", role: "Owner · San Miguel" },
      t4: { quote: "\"Logging visitors and parcels in a notebook is slow and unsafe. A smart access system controlled by the administration would be much better.\"", role: "Resident · San Miguel" } },
    how: { label: "How It Works", title: "In 3 steps, your condominium digitalized", step1: { number: "01", title: "Register your building", desc: "The administrator creates the building profile, adds units, and links each resident to their unit." }, step2: { number: "02", title: "Invite your residents", desc: "Each owner and tenant creates their account linked to their unit. Immediate access to payments, reservations, and announcements." }, step3: { number: "03", title: "Manage from one place", desc: "Forget WhatsApp and Excel. All condominium operations on your smartphone, available 24/7." } },
    segments: { label: "Who is Edifika for?", title: "Designed for every condominium stakeholder", admin: { title: "Administrators", desc: "Manage multiple buildings from a centralized dashboard. Less operational burden, more transparency.", b1: "Unified control panel", b2: "Defaulter control and collection", b3: "PDF financial reports", b4: "Publish announcements", b5: "Approve reservations", quote: "\"I used to manage everything with Excel and WhatsApp. Now I manage 15 buildings from one place.\"", author: "— César, administrator" }, resident: { title: "Owners & Tenants", desc: "Check your debt, reserve common areas, and stay informed without depending on the administrator.", b1: "View current debt in real-time", b2: "Pay online with Culqi/Yape", b3: "Own payment history", b4: "Reserve common areas", b5: "Receive announcements instantly", quote: "\"I no longer need to visit the administrator's office to know how much I owe. I see everything in the app.\"", author: "— Andrea, owner" } },
    pricing: { label: "Pricing", title: "Clear pricing, no surprises", subtitle: "Choose the plan that fits your community's size.", starter: { name: "Basic", price: "150", period: "/month per building", desc: "Ideal for small buildings starting their digitalization.", f1: "✓ Up to 20 units", f2: "✓ Payment and debt management", f3: "✓ Official communications", f4: "✓ Common area reservations", f5: "✓ Email support", btn: "Get Started" }, pro: { name: "Professional", badge: "Most chosen", price: "300", period: "/month per building", desc: "For medium-sized buildings with higher transaction volumes.", f1: "✓ Up to 60 units", f2: "✓ Everything in Basic plan", f3: "✓ Exportable PDF reports", f4: "✓ Advanced push notifications", f5: "✓ Online payment with Culqi", f6: "✓ Priority support", btn: "Get Started" }, enterprise: { name: "Enterprise", price_label: "Custom", desc: "For property management companies handling multiple buildings.", f1: "✓ Unlimited buildings", f2: "✓ Everything in Professional plan", f3: "✓ Multi-building dashboard", f4: "✓ Integration API", f5: "✓ Dedicated onboarding", f6: "✓ Guaranteed SLA", btn: "Contact Us" } },
    team: { label: "Who are we?", title: "Meet Condomia", subtitle: "We are a Peruvian technology startup transforming residential community management through accessible and intuitive digital solutions.", mission: "Our Mission", mission_text: "Transform residential community management through accessible and intuitive digital solutions that centralize administrative processes, improve communication, and promote transparency between administrators and residents.", vision: "Our Vision", vision_text: "Become the leading platform for condominium management in Latin America, being the digital ally of every residential community seeking to operate with order, transparency, and trust.", team_label: "The team", team_title: "Built by Software Engineering Students", team_sub: "Peruvian University of Applied Sciences · Period 202620" },
    cta: { title: "Ready to digitalize your condominium?", subtitle: "Join communities already managing their buildings with Edifika. No complications, no long contracts.", placeholder_name: "Your name", placeholder_email: "Email address", placeholder_building: "Building or company name", submit: "Request free demo", success: "Thank you! We'll be in touch with you very soon.", note: "No credit card · No commitments · Response in 24h" },
    footer: { brand: "By Condomia · Lima, Peru · 2026", copyright: "© 2026 Condomia. All rights reserved. · Peruvian University of Applied Sciences", product: "Product", company: "Company", segments_footer: "Segments", contact: "Contact", legal: "Legal", address: "Av. Primavera 2390, Santiago de Surco, Lima, Peru" },
    terms: { title: "Terms and Conditions", updated: "Last updated: December 5, 2026", link: "Terms and Conditions", accept: "I accept the", accept_btn: "Got it", s1_t: "1. Acceptance of terms", s1_p: "By accessing this website, requesting a demo or using the Edifika platform, you agree to these Terms and Conditions. If you do not agree with them, please do not use the service.", s2_t: "2. Service description", s2_p: "Edifika is a condominium management platform by Condomia that lets you manage payments and debts, book common areas, publish official announcements and manage units and residents.", s3_t: "3. Registration and user accounts", s3_p: "To use the platform you must create an account with accurate, up-to-date information. You are responsible for keeping your credentials confidential and for all activity under your account. The condominium administrator is responsible for correctly linking each resident to their unit.", s4_t: "4. Plans, payments and billing", s4_p: "Plans are billed monthly per building according to the rates published on this site. Online payments are processed by third-party gateways (such as Culqi or Yape); Edifika does not store full card details. Rates may change with at least 30 days' prior notice.", s5_t: "5. Acceptable use", s5_p: "You agree not to use the platform for unlawful purposes, post offensive or false content in the community channel, attempt to access other users' accounts or data, or interfere with the operation of the service. We may suspend accounts that break these rules.", s6_t: "6. Personal data protection", s6_p: "We process your personal data in accordance with Peru's Personal Data Protection Law (Law No. 29733) and its regulations. We use your information only to provide the service, contact you about your request and improve the platform. You may exercise your rights of access, rectification, cancellation and objection by writing to contacto@edifika.pe.", s7_t: "7. Intellectual property", s7_p: "The Edifika brand, software, designs and content on this site are the property of Condomia. Copying, modifying or distributing them without prior written permission is not allowed.", s8_t: "8. Limitation of liability", s8_p: "Edifika is provided “as is”. We work to keep the service available and secure, but we do not guarantee it will be free of interruptions or errors. Condomia is not responsible for the condominium's administrative decisions or for failures of third-party services.", s9_t: "9. Changes", s9_p: "We may update these terms at any time. We will publish the current version on this site with its last-updated date. Continued use of the service means you accept the changes.", s10_t: "10. Governing law and contact", s10_p: "These terms are governed by the laws of the Republic of Peru. Any dispute will be settled before the courts of Lima. For questions, write to contacto@edifika.pe." }
  }
};

// ── MAIN ──
document.addEventListener('DOMContentLoaded', () => {

    const translations = TRANSLATIONS;

    let currentLang = localStorage.getItem('language') || 'es';
    let currentTheme = localStorage.getItem('theme') || 'light';

    // Get a translation value by dot-path key
    function t(key) {
      const keys = key.split('.');
      let value = translations[currentLang];
      for (const k of keys) {
        value = value?.[k];
      }
      return value ?? key;
    }

    // Apply all translations to the DOM
    function updateLanguage(lang) {
      currentLang = lang;

      // Hero title (has inner HTML structure)
      const heroTitle = document.getElementById('hero-title');
      if (heroTitle) {
        heroTitle.innerHTML = `${t('hero.title1')}<br /><span class="gradient-text">${t('hero.title2')}</span>,<br />${t('hero.title3')}`;
      }

      // All elements with data-i18n
      document.querySelectorAll('[data-i18n]').forEach(el => {
        if (el.id === 'hero-title') return; // already handled
        el.textContent = t(el.dataset.i18n);
      });

      // Input placeholders
      document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.placeholder = t(el.dataset.i18nPlaceholder);
      });

      document.documentElement.lang = lang;
      localStorage.setItem('language', lang);

      // Sync button active states
      document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
      });
    }

    // Apply theme
    function setTheme(theme) {
      currentTheme = theme;
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('theme', theme);

      document.querySelectorAll('[data-theme-btn]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.themeBtn === theme);
      });
    }

    // ── Language buttons ──
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => updateLanguage(btn.dataset.lang));
    });

    // ── Theme buttons ──
    document.querySelectorAll('[data-theme-btn]').forEach(btn => {
      btn.addEventListener('click', () => setTheme(btn.dataset.themeBtn));
    });

    // ── Init ──
    updateLanguage(currentLang);
    setTheme(currentTheme);

    // ── Navbar scroll effect ──
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    });

    // ── Hamburger menu ──
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
      mobileMenu.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => mobileMenu.classList.remove('open'));
      });
    }

    // ── Scroll reveal ──
    const reveals = document.querySelectorAll(
      '.feature-card, .step, .segment-card, .team-card, .pricing-card, .stat-big, .shot, .testimonial-card'
    );
    reveals.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 80);
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });

    reveals.forEach(el => observer.observe(el));

    // ── Active nav link highlight on scroll ──
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
      });
      navLinks.forEach(a => {
        a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--primary)' : '';
      });
    });
});

// ── CTA form submit ──
function handleSubmit(e) {
  e.preventDefault();
  document.getElementById('cta-form').style.display = 'none';
  document.getElementById('cta-success').style.display = 'block';
}

// ── Screenshot lightbox ──
(function initLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;

  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-cap');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const closeBtn = document.getElementById('lightbox-close');

  // Every screenshot button, in document order
  const shots = Array.from(document.querySelectorAll('.shot-img-btn'));
  let index = 0;
  let lastFocused = null;

  function captionFor(btn) {
    const fig = btn.closest('figure');
    const cap = fig && fig.querySelector('.shot-cap');
    return cap ? cap.textContent.trim() : '';
  }

  function render(i) {
    index = (i + shots.length) % shots.length;
    const btn = shots[index];
    lbImg.src = btn.dataset.shotSrc;
    lbImg.alt = btn.dataset.shotAlt || '';
    lbCap.textContent = captionFor(btn);
  }

  function open(i) {
    lastFocused = document.activeElement;
    render(i);
    lb.hidden = false;
    document.body.classList.add('lb-open');
    closeBtn.focus();
  }

  function close() {
    lb.hidden = true;
    document.body.classList.remove('lb-open');
    if (lastFocused) lastFocused.focus();
  }

  shots.forEach((btn, i) => btn.addEventListener('click', () => open(i)));

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', () => render(index - 1));
  nextBtn.addEventListener('click', () => render(index + 1));

  // Click on the backdrop (but not on the image/caption) closes
  lb.addEventListener('click', (e) => {
    if (e.target === lb) close();
  });

  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') render(index - 1);
    else if (e.key === 'ArrowRight') render(index + 1);
  });
})();

// ── Terms and conditions modal ──
(function initTerms() {
  const modal = document.getElementById('terms-modal');
  if (!modal) return;
  const closeBtn = document.getElementById('terms-close');
  const acceptBtn = document.getElementById('terms-accept');
  const checkbox = document.getElementById('cta-terms');
  let lastFocused = null;
  let fromForm = false;

  function open(e) {
    e.preventDefault();
    lastFocused = document.activeElement;
    fromForm = !!e.currentTarget.closest('.cta-form');
    modal.hidden = false;
    modal.querySelector('.terms-body').scrollTop = 0;
    document.body.classList.add('lb-open');
    closeBtn.focus();
  }

  function close() {
    modal.hidden = true;
    document.body.classList.remove('lb-open');
    if (lastFocused) lastFocused.focus();
  }

  document.querySelectorAll('[data-open-terms]').forEach(el => el.addEventListener('click', open));
  closeBtn.addEventListener('click', close);
  acceptBtn.addEventListener('click', () => {
    if (fromForm && checkbox) checkbox.checked = true;
    close();
  });
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  document.addEventListener('keydown', (e) => {
    if (!modal.hidden && e.key === 'Escape') close();
  });
  if (location.hash === '#terms') document.querySelector('a[data-open-terms]')?.click();
})();

// ── Videos About-the-Product y About-the-Team ──
(function initVideos() {
  document.querySelectorAll('.video-frame[data-youtube-id]').forEach((frame) => {
    const play = frame.querySelector('button.video-poster');
    if (!play) return;
    play.addEventListener('click', () => {
      const id = (frame.dataset.youtubeId || '').trim();
      if (!id) {
        const soon = frame.querySelector('.video-soon');
        if (soon) soon.hidden = false;
        return;
      }
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
      iframe.title = frame.dataset.videoTitle || 'Video de Edifika';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      frame.replaceChildren(iframe);
    });
  });
})();
