const root = document.documentElement;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const translations = {
  en: {
    'nav.logo': 'Growth Marketing',
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.about': 'About',
    'nav.portfolio': 'Portfolio',
    'nav.pricing': 'Pricing',
    'nav.contact': 'Contact',
    'nav.cta': 'Start Your Project',
    'nav.lang': 'AR',
    'nav.theme': 'Theme',
    'hero.eyebrow': 'Digital Growth Partner',
    'hero.title': 'Grow Your Business with Professional Marketing',
    'hero.subtitle': 'We build high-impact marketing strategies that blend creativity, data, and performance to scale your revenue.',
    'hero.primary': 'Get Started',
    'hero.secondary': 'View Services',
    'hero.stat1': 'Campaigns Launched',
    'hero.stat2': 'Client Satisfaction',
    'hero.stat3': 'Revenue Driven',
    'about.eyebrow': 'About Us',
    'about.title': 'We are the growth team behind bold brands.',
    'about.subtitle': 'From strategy to execution, we blend creative storytelling with data-driven optimization to deliver measurable results.',
    'about.feature1.title': 'Professional Team',
    'about.feature1.desc': 'Experienced strategists, designers, and media buyers aligned on growth.',
    'about.feature2.title': 'Smart Marketing Strategy',
    'about.feature2.desc': 'Full-funnel frameworks tailored to your audience and goals.',
    'about.feature3.title': 'Data Driven Results',
    'about.feature3.desc': 'Continuous testing, analytics, and insights to maximize ROI.',
    'services.eyebrow': 'Services',
    'services.title': 'Full-stack marketing to accelerate your growth.',
    'services.subtitle': 'We design, execute, and optimize multi-channel campaigns that convert.',
    'services.seo.title': 'SEO Optimization',
    'services.seo.desc': 'Technical audits, on-page, and content sprints to rank and convert.',
    'services.social.title': 'Social Media Marketing',
    'services.social.desc': 'Creative storytelling with performance ad sets across social platforms.',
    'services.content.title': 'Content Marketing',
    'services.content.desc': 'Editorial calendars, blogs, and lead magnets aligned to your funnel.',
    'services.branding.title': 'Branding',
    'services.branding.desc': 'Brand systems that make you memorable and trusted.',
    'services.paid.title': 'Paid Ads Management',
    'services.paid.desc': 'ROI-first campaigns across Google, Meta, and programmatic.',
    'services.analytics.title': 'Analytics & Reporting',
    'services.analytics.desc': 'Dashboards, attribution, and insights to drive decisions.',
    'portfolio.eyebrow': 'Portfolio',
    'portfolio.title': 'Selected work that moved the needle.',
    'portfolio.subtitle': 'A mix of performance campaigns and brand launches.',
    'portfolio.p1.title': 'Project Alpha',
    'portfolio.p1.category': 'Ecommerce | Paid Media',
    'portfolio.p2.title': 'Project Beta',
    'portfolio.p2.category': 'B2B SaaS | Demand Gen',
    'portfolio.p3.title': 'Project Gamma',
    'portfolio.p3.category': 'Fintech | Brand Launch',
    'portfolio.p4.title': 'Project Delta',
    'portfolio.p4.category': 'Healthcare | Content',
    'portfolio.p5.title': 'Project Epsilon',
    'portfolio.p5.category': 'Marketplace | SEO',
    'portfolio.p6.title': 'Project Zeta',
    'portfolio.p6.category': 'Education | Social',
    'pricing.eyebrow': 'Pricing',
    'pricing.title': 'Choose the plan that fits your goals.',
    'pricing.subtitle': 'Transparent, scalable packages for every growth stage.',
    'pricing.recommended': 'Recommended',
    'pricing.basic.title': 'Basic Plan',
    'pricing.basic.price': '$699/mo',
    'pricing.basic.f1': 'Website audit & quick wins',
    'pricing.basic.f2': '2 campaigns/month',
    'pricing.basic.f3': 'Monthly reporting',
    'pricing.basic.cta': 'Start Basic',
    'pricing.pro.title': 'Professional Plan',
    'pricing.pro.price': '$1299/mo',
    'pricing.pro.f1': 'Full-funnel strategy',
    'pricing.pro.f2': '4-6 campaigns/month',
    'pricing.pro.f3': 'Weekly optimization',
    'pricing.pro.f4': 'Advanced analytics',
    'pricing.pro.cta': 'Start Professional',
    'pricing.business.title': 'Business Plan',
    'pricing.business.price': 'Custom',
    'pricing.business.f1': 'Dedicated growth squad',
    'pricing.business.f2': 'Multi-market expansion',
    'pricing.business.f3': 'Always-on experimentation',
    'pricing.business.f4': 'Executive reporting',
    'pricing.business.cta': 'Talk to Us',
    'testimonials.eyebrow': 'Testimonials',
    'testimonials.title': 'What our clients say.',
    'testimonials.subtitle': 'Real feedback from partners we scaled with.',
    'testimonials.t1.quote': '“Their team rebuilt our acquisition engine and doubled ROAS in 90 days.”',
    'testimonials.t1.name': 'Sarah Chen',
    'testimonials.t1.role': 'CMO, SaaS Startup',
    'testimonials.t2.quote': '“Transparent reporting and relentless optimization. We trust them with every launch.”',
    'testimonials.t2.name': 'Omar Ali',
    'testimonials.t2.role': 'Founder, D2C Brand',
    'testimonials.t3.quote': '“The team is proactive, data-driven, and fast. Our pipeline is healthier than ever.”',
    'testimonials.t3.name': 'Lina Haddad',
    'testimonials.t3.role': 'Head of Growth, Fintech',
    'contact.eyebrow': 'Contact',
    'contact.title': 'Let’s build your next growth chapter.',
    'contact.subtitle': 'Tell us about your goals and we’ll craft a plan.',
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.message': 'Message',
    'contact.submit': 'Send Message',
    'contact.success': 'Thanks! We’ll get back to you shortly.',
    'contact.info.title': 'Visit Us',
    'contact.info.desc': 'We partner with clients worldwide from our remote-first studio.',
    'contact.info.email.label': 'Email:',
    'contact.info.phone.label': 'Phone:',
    'footer.text': '© 2026 Growth Marketing. All rights reserved.',
    'footer.services': 'Services',
    'footer.portfolio': 'Portfolio',
    'footer.contact': 'Contact',
    errors: {
      nameRequired: 'Name is required.',
      nameShort: 'Name must be at least 2 characters.',
      emailRequired: 'Email is required.',
      emailInvalid: 'Please enter a valid email address.',
      messageRequired: 'Message is required.',
      messageShort: 'Message must be at least 10 characters.'
    }
  },
  ar: {
    'nav.logo': 'جروث ماركتنغ',
    'nav.home': 'الرئيسية',
    'nav.services': 'الخدمات',
    'nav.about': 'من نحن',
    'nav.portfolio': 'الأعمال',
    'nav.pricing': 'الأسعار',
    'nav.contact': 'تواصل',
    'nav.cta': 'ابدأ مشروعك',
    'nav.lang': 'EN',
    'nav.theme': 'الوضع',
    'hero.eyebrow': 'شريك نمو رقمي',
    'hero.title': 'نمّي أعمالك مع التسويق الاحترافي',
    'hero.subtitle': 'نصمم استراتيجيات تسويقية مؤثرة تمزج الإبداع بالبيانات لزيادة الإيرادات.',
    'hero.primary': 'ابدأ الآن',
    'hero.secondary': 'عرض الخدمات',
    'hero.stat1': 'حملات تم إطلاقها',
    'hero.stat2': 'رضا العملاء',
    'hero.stat3': 'إيرادات محققة',
    'about.eyebrow': 'من نحن',
    'about.title': 'نحن فريق النمو خلف العلامات الطموحة.',
    'about.subtitle': 'من الاستراتيجية إلى التنفيذ، نمزج السرد الإبداعي بالتحسين القائم على البيانات لنتائج ملموسة.',
    'about.feature1.title': 'فريق محترف',
    'about.feature1.desc': 'خبراء استراتيجيات ومصممين ومديري إعلانات يعملون للنمو.',
    'about.feature2.title': 'استراتيجية ذكية',
    'about.feature2.desc': 'أطر قمع مخصصة لجمهورك وأهدافك.',
    'about.feature3.title': 'نتائج مدفوعة بالبيانات',
    'about.feature3.desc': 'اختبارات وتحليلات مستمرة لتعظيم العائد.',
    'services.eyebrow': 'الخدمات',
    'services.title': 'تسويق متكامل لتسريع نموك.',
    'services.subtitle': 'نصمم وننفذ ونحسّن حملات متعددة القنوات تحقق التحويل.',
    'services.seo.title': 'تحسين محركات البحث',
    'services.seo.desc': 'تدقيق تقني وتحسين الصفحات ومحتوى للترتيب والتحويل.',
    'services.social.title': 'تسويق عبر التواصل الاجتماعي',
    'services.social.desc': 'سرد إبداعي مع حملات أداء على المنصات الاجتماعية.',
    'services.content.title': 'تسويق المحتوى',
    'services.content.desc': 'خطط محتوى ومدونات وعروض جذب حسب القمع.',
    'services.branding.title': 'الهوية والعلامة',
    'services.branding.desc': 'أنظمة علامة تجعل حضورك مميزاً وموثوقاً.',
    'services.paid.title': 'إدارة الإعلانات المدفوعة',
    'services.paid.desc': 'حملات تركز على العائد عبر جوجل وميتا وبرامجية.',
    'services.analytics.title': 'التحليلات والتقارير',
    'services.analytics.desc': 'لوحات ومصادر إسناد ورؤى لاتخاذ القرار.',
    'portfolio.eyebrow': 'الأعمال',
    'portfolio.title': 'أعمال مختارة أحدثت فرقاً.',
    'portfolio.subtitle': 'مزيج من حملات الأداء وإطلاق العلامات.',
    'portfolio.p1.title': 'مشروع ألفا',
    'portfolio.p1.category': 'تجارة إلكترونية | إعلانات مدفوعة',
    'portfolio.p2.title': 'مشروع بيتا',
    'portfolio.p2.category': 'برمجيات B2B | توليد الطلب',
    'portfolio.p3.title': 'مشروع جاما',
    'portfolio.p3.category': 'فينتك | إطلاق علامة',
    'portfolio.p4.title': 'مشروع دلتا',
    'portfolio.p4.category': 'رعاية صحية | محتوى',
    'portfolio.p5.title': 'مشروع إبسلون',
    'portfolio.p5.category': 'سوق إلكتروني | سيو',
    'portfolio.p6.title': 'مشروع زيتا',
    'portfolio.p6.category': 'تعليم | اجتماعي',
    'pricing.eyebrow': 'الأسعار',
    'pricing.title': 'اختر الخطة المناسبة لأهدافك.',
    'pricing.subtitle': 'حزم واضحة وقابلة للتوسع لكل مرحلة نمو.',
    'pricing.recommended': 'مفضل',
    'pricing.basic.title': 'الخطة الأساسية',
    'pricing.basic.price': '699$ /شهر',
    'pricing.basic.f1': 'تدقيق موقع وخطوات سريعة',
    'pricing.basic.f2': 'حملتان شهرياً',
    'pricing.basic.f3': 'تقرير شهري',
    'pricing.basic.cta': 'ابدأ الأساسية',
    'pricing.pro.title': 'الخطة الاحترافية',
    'pricing.pro.price': '1299$ /شهر',
    'pricing.pro.f1': 'استراتيجية شاملة',
    'pricing.pro.f2': '4-6 حملات شهرياً',
    'pricing.pro.f3': 'تحسين أسبوعي',
    'pricing.pro.f4': 'تحليلات متقدمة',
    'pricing.pro.cta': 'ابدأ الاحترافية',
    'pricing.business.title': 'خطة الأعمال',
    'pricing.business.price': 'مخصص',
    'pricing.business.f1': 'فريق نمو مخصص',
    'pricing.business.f2': 'توسع لأسواق متعددة',
    'pricing.business.f3': 'تجارب دائمة',
    'pricing.business.f4': 'تقارير تنفيذية',
    'pricing.business.cta': 'تحدث معنا',
    'testimonials.eyebrow': 'آراء العملاء',
    'testimonials.title': 'ماذا يقول عملاؤنا.',
    'testimonials.subtitle': 'آراء حقيقية من شركاء نمونا معهم.',
    'testimonials.t1.quote': '"أعادوا بناء محرك الاكتساب لدينا وضاعفوا العائد خلال 90 يوماً."',
    'testimonials.t1.name': 'سارة تشن',
    'testimonials.t1.role': 'مديرة التسويق، شركة برمجيات',
    'testimonials.t2.quote': '"تقارير شفافة وتحسين مستمر. نثق بهم في كل إطلاق."',
    'testimonials.t2.name': 'عمر علي',
    'testimonials.t2.role': 'مؤسس، علامة D2C',
    'testimonials.t3.quote': '"فريق استباقي وبيانات دقيقة وسرعة في التنفيذ. خط المبيعات أفضل من أي وقت."',
    'testimonials.t3.name': 'لينا حداد',
    'testimonials.t3.role': 'رئيسة النمو، فينتك',
    'contact.eyebrow': 'تواصل',
    'contact.title': 'لنصنع فصل النمو القادم لك.',
    'contact.subtitle': 'أخبرنا عن أهدافك لنعد خطة.',
    'contact.name': 'الاسم',
    'contact.email': 'البريد الإلكتروني',
    'contact.message': 'الرسالة',
    'contact.submit': 'أرسل الرسالة',
    'contact.success': 'شكراً! سنعود إليك قريباً.',
    'contact.info.title': 'زرنا',
    'contact.info.desc': 'نتعاون مع عملاء حول العالم من استوديو عن بعد.',
    'contact.info.email.label': 'البريد:',
    'contact.info.phone.label': 'الهاتف:',
    'footer.text': '© 2026 جروث ماركتنغ. جميع الحقوق محفوظة.',
    'footer.services': 'الخدمات',
    'footer.portfolio': 'الأعمال',
    'footer.contact': 'تواصل',
    errors: {
      nameRequired: 'الاسم مطلوب.',
      nameShort: 'الاسم يجب أن يكون حرفين على الأقل.',
      emailRequired: 'البريد الإلكتروني مطلوب.',
      emailInvalid: 'يرجى إدخال بريد إلكتروني صحيح.',
      messageRequired: 'الرسالة مطلوبة.',
      messageShort: 'الرسالة يجب أن تكون 10 أحرف على الأقل.'
    }
  }
};

const navToggle = document.querySelector('.nav-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const themeToggle = document.getElementById('theme-toggle');
const langToggle = document.getElementById('lang-toggle');
const backToTop = document.getElementById('back-to-top');
const navbar = document.getElementById('navbar');
const loader = document.getElementById('loader');
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');
const testimonialTrack = document.getElementById('testimonial-track');
const testimonialDots = document.getElementById('testimonial-dots');
const prevBtn = document.getElementById('prev-testimonial');
const nextBtn = document.getElementById('next-testimonial');
const slides = Array.from(document.querySelectorAll('.slide'));
let currentLang = root.lang || 'en';
let currentTheme = root.dataset.theme || 'dark';
let sliderInterval;

const themeLabels = {
  en: { dark: 'Switch to light theme', light: 'Switch to dark theme' },
  ar: { dark: 'التبديل إلى الوضع الفاتح', light: 'التبديل إلى الوضع الداكن' }
};

const langLabels = {
  en: 'Switch to Arabic',
  ar: 'التبديل إلى الإنجليزية'
};

function applyTranslations(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const text = translations[lang][key];
    if (typeof text === 'string') {
      el.textContent = text;
    }
  });
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('langPreference', lang);
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  langToggle.textContent = translations[lang]['nav.lang'];
   langToggle.setAttribute('aria-label', langLabels[lang]);
  applyTranslations(lang);
  setTheme(currentTheme);
  updateSliderDirection();
}

function setTheme(theme) {
  currentTheme = theme;
  root.dataset.theme = theme;
  localStorage.setItem('themePreference', theme);
  const iconEl = themeToggle.querySelector('.theme-icon');
  if (iconEl) iconEl.textContent = theme === 'dark' ? '☾' : '☀';
  const label = themeLabels[currentLang][theme];
  themeToggle.setAttribute('aria-label', label);
}

function toggleTheme() {
  setTheme(currentTheme === 'dark' ? 'light' : 'dark');
}

function toggleLanguage() {
  setLanguage(currentLang === 'en' ? 'ar' : 'en');
}

function handleNavScroll() {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  if (window.scrollY > 500) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}

function toggleMobileMenu() {
  const isOpen = mobileMenu.classList.toggle('open');
  navToggle.classList.toggle('active', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
}

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  navToggle.classList.remove('active');
  navToggle.setAttribute('aria-expanded', 'false');
}

function smoothScroll(e) {
  if (e.target.hash) {
    e.preventDefault();
    const target = document.querySelector(e.target.hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      closeMobileMenu();
    }
  }
}

function initReveal() {
  const revealables = document.querySelectorAll('[data-reveal]');
  if (prefersReducedMotion) {
    revealables.forEach(el => el.classList.add('revealed'));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
  revealables.forEach(el => observer.observe(el));
}

function buildDots() {
  slides.forEach((_, idx) => {
    const btn = document.createElement('button');
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-label', `Go to testimonial ${idx + 1}`);
    btn.addEventListener('click', () => goToSlide(idx, true));
    testimonialDots.appendChild(btn);
  });
}

function updateDots(index) {
  testimonialDots.querySelectorAll('button').forEach((btn, i) => {
    btn.classList.toggle('active', i === index);
    btn.setAttribute('aria-selected', i === index ? 'true' : 'false');
  });
}

function updateSliderDirection() {
  const dirFactor = root.dir === 'rtl' ? 1 : -1;
  testimonialTrack.style.transform = `translateX(${dirFactor * currentIndex * 100}%)`;
}

let currentIndex = 0;

function goToSlide(index, manual = false) {
  currentIndex = (index + slides.length) % slides.length;
  const dirFactor = root.dir === 'rtl' ? 1 : -1;
  testimonialTrack.style.transform = `translateX(${dirFactor * currentIndex * 100}%)`;
  updateDots(currentIndex);
  if (manual) restartSlider();
}

function startSlider() {
  if (prefersReducedMotion) return;
  stopSlider();
  sliderInterval = setInterval(() => {
    goToSlide(currentIndex + 1);
  }, 5000);
}

function stopSlider() {
  if (sliderInterval) clearInterval(sliderInterval);
}

function restartSlider() {
  stopSlider();
  startSlider();
}

function initSliderVisibilityObserver() {
  const section = document.getElementById('testimonials');
  if (!section || prefersReducedMotion) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) startSlider();
      else stopSlider();
    });
  }, { threshold: 0.2 });
  obs.observe(section);
}

function validateName(value) {
  if (!value.trim()) return translations[currentLang].errors.nameRequired;
  if (value.trim().length < 2) return translations[currentLang].errors.nameShort;
  return '';
}

function validateEmail(value) {
  if (!value.trim()) return translations[currentLang].errors.emailRequired;
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!pattern.test(value.trim())) return translations[currentLang].errors.emailInvalid;
  return '';
}

function validateMessage(value) {
  if (!value.trim()) return translations[currentLang].errors.messageRequired;
  if (value.trim().length < 10) return translations[currentLang].errors.messageShort;
  return '';
}

function showError(fieldId, message) {
  const errorEl = document.getElementById(`error-${fieldId}`);
  const input = document.getElementById(fieldId);
  if (errorEl && input) {
    errorEl.textContent = message;
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }
}

function handleFormSubmit(e) {
  e.preventDefault();
  const name = contactForm.name.value;
  const email = contactForm.email.value;
  const message = contactForm.message.value;

  const errors = {
    name: validateName(name),
    email: validateEmail(email),
    message: validateMessage(message)
  };

  showError('name', errors.name);
  showError('email', errors.email);
  showError('message', errors.message);

  const hasError = Object.values(errors).some(Boolean);
  if (!hasError) {
    formSuccess.hidden = false;
    contactForm.reset();
  } else {
    formSuccess.hidden = true;
  }
}

function attachFormValidation() {
  if (!contactForm) return;
  contactForm.addEventListener('submit', handleFormSubmit);
  ['name', 'email', 'message'].forEach(field => {
    const input = contactForm[field];
    if (!input) return;
    input.addEventListener('blur', () => {
      const validator = field === 'name' ? validateName : field === 'email' ? validateEmail : validateMessage;
      showError(field, validator(input.value));
    });
    input.addEventListener('input', () => showError(field, ''));
  });
}

function hideLoader() {
  if (!loader) return;
  loader.classList.add('hidden');
}

function initBackToTop() {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initNavLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', smoothScroll);
  });
}

function initMobileMenu() {
  navToggle.addEventListener('click', toggleMobileMenu);
  mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMobileMenu));
}

function initThemeToggle() {
  themeToggle.addEventListener('click', toggleTheme);
}

function initLangToggle() {
  langToggle.addEventListener('click', toggleLanguage);
}

function initScrollHandlers() {
  handleNavScroll();
  window.addEventListener('scroll', handleNavScroll);
}

function initSliderControls() {
  buildDots();
  updateDots(0);
  prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1, true));
  nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1, true));
  testimonialTrack.addEventListener('mouseenter', stopSlider);
  testimonialTrack.addEventListener('mouseleave', startSlider);
}

function init() {
  setTheme(currentTheme);
  setLanguage(currentLang);
  applyTranslations(currentLang);
  initThemeToggle();
  initLangToggle();
  initMobileMenu();
  initNavLinks();
  initScrollHandlers();
  initReveal();
  initSliderControls();
  initSliderVisibilityObserver();
  attachFormValidation();
  initBackToTop();
  if (!prefersReducedMotion) startSlider();
  window.addEventListener('load', hideLoader);
}

document.addEventListener('DOMContentLoaded', init);
