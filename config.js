const CONFIG = {
  currency: {
    symbol: '',
    code: 'CUP',
    locale: 'es-CU',
  },
  favicon: {
    type: 'custom',
    href: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="%23A0522D"/><text x="50" y="72" font-size="64" text-anchor="middle" fill="white">W</text></svg>',
  },
  logo: {
    type: 'image',
    size: 40,
    svg: '',
    img: 'wood_profile.jpg',
    alt: 'WoodWorks Logo',
  },
  theme: {
    '--cream': '#F5EDE0',
    '--warm-white': '#FAF6EF',
    '--sienna': '#8B4513',
    '--terracotta': '#A0522D',
    '--dusty-rose': '#CD853F',
    '--sage': '#5D7A3E',
    '--charcoal': '#2C1810',
    '--muted': '#8B7355',
    '--border': '#D4C4B0',
    '--shadow': 'rgba(44,24,16,0.12)',
  },
  whatsapp: {
    number: '5355597502',
  },
  store: {
    name: 'WoodWorks',
    tagline: 'Artesanías de Madera',
    email: 'dnorde540@gmail.com',
    location: 'La Habana, Cuba',
    hours: {
      weekdays: '9:00 – 18:00',
      saturday: '10:00 – 14:00',
    },
    social: {
      facebook: 'https://www.facebook.com/profile.php?id=61579900713393',
      instagram: 'https://www.instagram.com/dinknit.crochet',
    },
  },
};

CONFIG.applyTheme = function () {
  const root = document.documentElement;
  Object.entries(this.theme).forEach(([key, val]) => {
    root.style.setProperty(key, val);
  });
};

CONFIG.applyLogo = function (containerId) {
  const container = document.getElementById(containerId || 'logoIcon');
  if (!container) return;
  const size = this.logo.size || 40;
  if (this.logo.type === 'image' && this.logo.img) {
    container.innerHTML = `<img src="${this.logo.img}" alt="${this.logo.alt}" style="width:${size}px;height:${size}px">`;
  } else {
    container.innerHTML = this.logo.svg;
  }
  const el = container.firstElementChild;
  if (el) {
    el.style.width = size + 'px';
    el.style.height = size + 'px';
  }
};

CONFIG.applyFavicon = function () {
  const link = document.getElementById('favicon');
  if (!link) return;
  if (this.favicon.type === 'custom' && this.favicon.href) {
    const href = this.favicon.href;
    link.href = href;
    link.type = href.endsWith('.svg') ? 'image/svg+xml' : 'image/x-icon';
  } else {
    const svg = (this.logo.svg || '').replace(/<\?xml.*?\?>/, '').trim();
    link.href = 'data:image/svg+xml,' + encodeURIComponent(svg);
    link.type = 'image/svg+xml';
  }
};
