/* ==========================================================================
   CROP 2MARKET — FULL-STACK CLIENT APPLICATION (HTML/CSS/JS + localStorage)
   ========================================================================== */
(() => {
  'use strict';

  const STORAGE_KEY = 'crop2market_state_v1';
  const TAB_USER_KEY = 'crop2market_tab_user';
  const PHOTO_CACHE_KEY = 'crop2market_photo_cache_v1';
  const ITEMS_PER_PAGE = 12;
  const INR_PER_USD = 84;

  const ORDER_STAGES = [
    { label: 'Order Confirmed', desc: 'Farmer notified & harvest queued' },
    { label: 'Packed at Farm', desc: 'Freshly sorted, graded & eco-packed' },
    { label: 'In Cold-Chain Transit', desc: 'Temperature-controlled highway transport' },
    { label: 'Out for Delivery', desc: 'Local rider approaching your doorstep' },
    { label: 'Delivered', desc: 'Handed over fresh to customer' }
  ];

  const CATEGORIES = [
    { id: 'Fruits', name: 'Fruits', icon: '🥭', tint: '#FFF3E0', desc: 'Orchard-ripened & tree-fresh' },
    { id: 'Vegetables', name: 'Vegetables', icon: '🥬', tint: '#E8F5E9', desc: 'Daily-picked greens & roots' },
    { id: 'Grains', name: 'Grains', icon: '🌾', tint: '#FFF8E1', desc: 'Aged basmati & heritage millets' },
    { id: 'Pulses', name: 'Pulses', icon: '🫘', tint: '#FBE9E7', desc: 'Unpolished protein-rich dals' },
    { id: 'Spices', name: 'Spices', icon: '🌶️', tint: '#FFEBEE', desc: 'Single-origin aromatic harvests' },
    { id: 'Dry Fruits', name: 'Dry Fruits', icon: '🥜', tint: '#EFEBE9', desc: 'Sun-dried nuts, dates & berries' },
    { id: 'Dairy & Honey', name: 'Dairy & Honey', icon: '🍯', tint: '#FFFDE7', desc: 'A2 bilona ghee & raw forest honey' },
    { id: 'Oils & Seeds', name: 'Oils & Seeds', icon: '🫒', tint: '#F1F8E9', desc: 'Wood-pressed oils & super seeds' }
  ];

  const DESTINATIONS = [
    // Villages (Alluri Sitharama Raju / Visakhapatnam Agency & Nearby)
    { name: 'Gullelu, Andhra Pradesh', type: 'Village' },
    { name: 'Pedabayalu, Andhra Pradesh', type: 'Village' },
    { name: 'Paderu, Andhra Pradesh', type: 'Village' },
    { name: 'Araku Valley, Andhra Pradesh', type: 'Village' },
    { name: 'Chintapalli, Andhra Pradesh', type: 'Village' },
    { name: 'Munchingiputtu, Andhra Pradesh', type: 'Village' },
    { name: 'Hukumpeta, Andhra Pradesh', type: 'Village' },
    { name: 'Dumbriguda, Andhra Pradesh', type: 'Village' },
    { name: 'Ananthagiri, Andhra Pradesh', type: 'Village' },
    { name: 'G. Madugula, Andhra Pradesh', type: 'Village' },
    { name: 'Koyyuru, Andhra Pradesh', type: 'Village' },
    { name: 'Gudem Kotha Veedhi, Andhra Pradesh', type: 'Village' },
    { name: 'Narsipatnam, Andhra Pradesh', type: 'Village' },
    { name: 'Chodavaram, Andhra Pradesh', type: 'Village' },
    // Major Cities
    { name: 'Visakhapatnam, Andhra Pradesh', type: 'City' },
    { name: 'Vijayawada, Andhra Pradesh', type: 'City' },
    { name: 'Hyderabad, Telangana', type: 'City' },
    { name: 'Mumbai, Maharashtra', type: 'City' },
    { name: 'Bengaluru, Karnataka', type: 'City' },
    { name: 'New Delhi, Delhi', type: 'City' },
    { name: 'Pune, Maharashtra', type: 'City' },
    { name: 'Chennai, Tamil Nadu', type: 'City' },
    { name: 'Ahmedabad, Gujarat', type: 'City' },
    { name: 'Jaipur, Rajasthan', type: 'City' },
    // Global Destinations (World Map)
    { name: 'Dubai, UAE', type: 'Global City' },
    { name: 'Singapore', type: 'Global City' },
    { name: 'London, UK', type: 'Global City' },
    { name: 'New York, USA', type: 'Global City' },
    { name: 'Tokyo, Japan', type: 'Global City' },
    { name: 'Sydney, Australia', type: 'Global City' },
    { name: 'Frankfurt, Germany', type: 'Global City' }
  ];

  const GLOBAL_DEST_NAMES = new Set([
    'Dubai, UAE',
    'Singapore',
    'London, UK',
    'New York, USA',
    'Tokyo, Japan',
    'Sydney, Australia',
    'Frankfurt, Germany'
  ]);

  // Accurate India Map coordinates on our 800x440 SVG canvas
  const MAP_COORDS = {
    'Pampore, Kashmir': { x: 365, y: 54 },
    'Ludhiana, Punjab': { x: 344, y: 98 },
    'New Delhi, Delhi': { x: 368, y: 126 },
    'Jaipur, Rajasthan': { x: 332, y: 158 },
    'Ahmedabad, Gujarat': { x: 282, y: 205 },
    'Junagadh, Gujarat': { x: 262, y: 222 },
    'Nashik, Maharashtra': { x: 315, y: 245 },
    'Mumbai, Maharashtra': { x: 298, y: 265 },
    'Pune, Maharashtra': { x: 318, y: 274 },
    'Ratnagiri, Maharashtra': { x: 302, y: 292 },
    'Latur, Maharashtra': { x: 346, y: 272 },
    'Hyderabad, Telangana': { x: 374, y: 280 },
    'Guntur, Andhra Pradesh': { x: 400, y: 294 },
    'Vijayawada, Andhra Pradesh': { x: 404, y: 286 },
    'Visakhapatnam, Andhra Pradesh': { x: 432, y: 254 },
    'Araku Valley, Andhra Pradesh': { x: 422, y: 242 },
    'Paderu, Andhra Pradesh': { x: 418, y: 248 },
    'Gullelu, Andhra Pradesh': { x: 416, y: 245 },
    'Pedabayalu, Andhra Pradesh': { x: 412, y: 246 },
    'Chintapalli, Andhra Pradesh': { x: 414, y: 256 },
    'Munchingiputtu, Andhra Pradesh': { x: 410, y: 243 },
    'Hukumpeta, Andhra Pradesh': { x: 420, y: 246 },
    'Dumbriguda, Andhra Pradesh': { x: 424, y: 244 },
    'Ananthagiri, Andhra Pradesh': { x: 426, y: 249 },
    'G. Madugula, Andhra Pradesh': { x: 415, y: 252 },
    'Koyyuru, Andhra Pradesh': { x: 418, y: 262 },
    'Gudem Kotha Veedhi, Andhra Pradesh': { x: 411, y: 258 },
    'Narsipatnam, Andhra Pradesh': { x: 425, y: 264 },
    'Chodavaram, Andhra Pradesh': { x: 428, y: 258 },
    'Coorg, Karnataka': { x: 325, y: 345 },
    'Bengaluru, Karnataka': { x: 354, y: 342 },
    'Chennai, Tamil Nadu': { x: 382, y: 338 },
    'Ooty, Tamil Nadu': { x: 335, y: 360 },
    'Munnar, Kerala': { x: 336, y: 374 },
    'Idukki, Kerala': { x: 334, y: 380 },
    'Alleppey, Kerala': { x: 328, y: 384 }
  };

  // World Map projection coordinates on 800x440 canvas (India region around x=552..575, y=195..238)
  const WORLD_COORDS = {
    'Pampore, Kashmir': { x: 556, y: 192 },
    'Ludhiana, Punjab': { x: 554, y: 199 },
    'New Delhi, Delhi': { x: 558, y: 204 },
    'Jaipur, Rajasthan': { x: 553, y: 209 },
    'Ahmedabad, Gujarat': { x: 547, y: 215 },
    'Junagadh, Gujarat': { x: 545, y: 218 },
    'Mumbai, Maharashtra': { x: 549, y: 223 },
    'Ratnagiri, Maharashtra': { x: 550, y: 226 },
    'Pune, Maharashtra': { x: 551, y: 224 },
    'Hyderabad, Telangana': { x: 560, y: 225 },
    'Visakhapatnam, Andhra Pradesh': { x: 568, y: 222 },
    'Bengaluru, Karnataka': { x: 558, y: 232 },
    'Chennai, Tamil Nadu': { x: 562, y: 232 },
    'Idukki, Kerala': { x: 556, y: 237 },
    'Dubai, UAE': { x: 505, y: 198 },
    'Singapore': { x: 618, y: 262 },
    'London, UK': { x: 382, y: 108 },
    'Frankfurt, Germany': { x: 410, y: 112 },
    'New York, USA': { x: 215, y: 148 },
    'Tokyo, Japan': { x: 705, y: 155 },
    'Sydney, Australia': { x: 718, y: 358 }
  };

  // Real-world geographic Latitude / Longitude coordinates for Live Map (Leaflet + GPS telemetry)
  const LATLNG_COORDS = {
    'Ratnagiri, Maharashtra': [16.9902, 73.3120],
    'Idukki, Kerala': [9.9189, 77.1025],
    'Ludhiana, Punjab': [30.9010, 75.8573],
    'Pampore, Kashmir': [34.0061, 74.9228],
    'Junagadh, Gujarat': [21.5222, 70.4579],
    'Latur, Maharashtra': [18.4088, 76.5604],
    'Nashik, Maharashtra': [19.9975, 73.7898],
    'Ooty, Tamil Nadu': [11.4102, 76.6950],
    'Munnar, Kerala': [10.0889, 77.0595],
    'Guntur, Andhra Pradesh': [16.3067, 80.4365],
    'Alleppey, Kerala': [9.4981, 76.3388],
    'Coorg, Karnataka': [12.3375, 75.8069],
    'Gullelu, Andhra Pradesh': [18.1850, 82.6150],
    'Pedabayalu, Andhra Pradesh': [18.1947, 82.5177],
    'Paderu, Andhra Pradesh': [18.0833, 82.6667],
    'Araku Valley, Andhra Pradesh': [18.3273, 82.8775],
    'Chintapalli, Andhra Pradesh': [17.8717, 82.3536],
    'Munchingiputtu, Andhra Pradesh': [18.3686, 82.5117],
    'Hukumpeta, Andhra Pradesh': [18.1650, 82.7430],
    'Dumbriguda, Andhra Pradesh': [18.2830, 82.8010],
    'Ananthagiri, Andhra Pradesh': [18.2290, 83.0080],
    'G. Madugula, Andhra Pradesh': [18.0210, 82.5230],
    'Koyyuru, Andhra Pradesh': [17.6540, 82.2260],
    'Gudem Kotha Veedhi, Andhra Pradesh': [17.8610, 82.2170],
    'Narsipatnam, Andhra Pradesh': [17.6673, 82.6126],
    'Chodavaram, Andhra Pradesh': [17.8323, 82.9369],
    'Visakhapatnam, Andhra Pradesh': [17.6868, 83.2185],
    'Vijayawada, Andhra Pradesh': [16.5062, 80.6480],
    'Hyderabad, Telangana': [17.3850, 78.4867],
    'Mumbai, Maharashtra': [19.0760, 72.8777],
    'Bengaluru, Karnataka': [12.9716, 77.5946],
    'New Delhi, Delhi': [28.6139, 77.2090],
    'Pune, Maharashtra': [18.5204, 73.8567],
    'Chennai, Tamil Nadu': [13.0827, 80.2707],
    'Ahmedabad, Gujarat': [23.0225, 72.5714],
    'Jaipur, Rajasthan': [26.9124, 75.7873],
    'Dubai, UAE': [25.2048, 55.2708],
    'Singapore': [1.3521, 103.8198],
    'London, UK': [51.5072, -0.1276],
    'Frankfurt, Germany': [50.1109, 8.6821],
    'New York, USA': [40.7128, -74.0060],
    'Tokyo, Japan': [35.6762, 139.6503],
    'Sydney, Australia': [-33.8688, 151.2093]
  };

  /* ========================================================================
     REAL PHOTOGRAPHY ENGINE (Wikipedia & Wikimedia Commons + SVG Fallback)
     ======================================================================== */
  const PRODUCT_WIKI_TITLES = {
    'prod-1': 'Alphonso mango', 'prod-2': 'Honeycrisp', 'prod-3': 'Banana', 'prod-4': 'Orange (fruit)',
    'prod-5': 'Concord grape', 'prod-6': 'Strawberry', 'prod-7': 'Pomegranate', 'prod-8': 'Mandarin orange',
    'prod-9': 'Guava', 'prod-10': 'Pitaya', 'prod-11': 'Kiwifruit', 'prod-12': 'Pineapple',
    'prod-13': 'Papaya', 'prod-14': 'Cantaloupe', 'prod-15': 'Sugar-apple', 'prod-16': 'Fig',
    'prod-17': 'Tomato', 'prod-18': 'Red onion', 'prod-19': 'Potato', 'prod-20': 'Spinach',
    'prod-21': 'Broccoli', 'prod-22': 'Cucumber', 'prod-23': 'Bell pepper', 'prod-24': 'Okra',
    'prod-25': 'Eggplant', 'prod-26': 'Cauliflower', 'prod-27': 'Carrot', 'prod-28': 'Green bean',
    'prod-29': 'Calabash', 'prod-30': 'Momordica charantia', 'prod-31': 'Sweet corn', 'prod-32': 'Garlic',
    'prod-33': 'Basmati', 'prod-34': 'White rice', 'prod-35': 'Wheat', 'prod-36': 'Emmer',
    'prod-37': 'Quinoa', 'prod-38': 'Pearl millet', 'prod-39': 'Eleusine coracana', 'prod-40': 'Sorghum',
    'prod-41': 'Foxtail millet', 'prod-42': 'Rolled oats', 'prod-43': 'Brown rice', 'prod-44': 'Black rice',
    'prod-45': 'Amaranth grain', 'prod-46': 'Buckwheat', 'prod-47': 'Barley', 'prod-48': 'Cornmeal',
    'prod-49': 'Pigeon pea', 'prod-50': 'Dal', 'prod-51': 'Mung bean', 'prod-52': 'Lentil',
    'prod-53': 'Chana masala', 'prod-54': 'Chickpea', 'prod-55': 'Kala chana', 'prod-56': 'Kidney bean',
    'prod-57': 'Pinto bean', 'prod-58': 'Vigna mungo', 'prod-59': 'Dal makhani', 'prod-60': 'Black-eyed pea',
    'prod-61': 'Split pea', 'prod-62': 'Macrotyloma uniflorum', 'prod-63': 'Vigna aconitifolia', 'prod-64': 'Soybean',
    'prod-65': 'Black pepper', 'prod-66': 'Turmeric', 'prod-67': 'Saffron', 'prod-68': 'Cardamom',
    'prod-69': 'Cinnamon', 'prod-70': 'Clove', 'prod-71': 'Chili pepper', 'prod-72': 'Cumin',
    'prod-73': 'Coriander', 'prod-74': 'Mustard seed', 'prod-75': 'Fenugreek', 'prod-76': 'Illicium verum',
    'prod-77': 'Nutmeg', 'prod-78': 'Fennel', 'prod-79': 'Ginger', 'prod-80': 'Bay leaf',
    'prod-81': 'Almond', 'prod-82': 'Cashew', 'prod-83': 'Walnut', 'prod-84': 'Pistachio',
    'prod-85': 'Date palm', 'prod-86': 'Raisin', 'prod-87': 'Sultana (grape)', 'prod-88': 'Dried fig',
    'prod-89': 'Dried apricot', 'prod-90': 'Euryale ferox', 'prod-91': 'Pine nut', 'prod-92': 'Dried cranberry',
    'prod-93': 'Blueberry', 'prod-94': 'Hazelnut', 'prod-95': 'Pecan', 'prod-96': 'Brazil nut',
    'prod-97': 'Ghee', 'prod-98': 'Honey', 'prod-99': 'Acacia honey', 'prod-100': 'Milk',
    'prod-101': 'Paneer', 'prod-102': 'Butter', 'prod-103': 'Dahi (curd)', 'prod-104': 'Holy basil',
    'prod-105': 'Honey jar', 'prod-106': 'Honeycomb', 'prod-107': 'Cream', 'prod-108': 'Clarified butter',
    'prod-109': 'Badam milk', 'prod-110': 'Feta', 'prod-111': 'Chaas', 'prod-112': 'Wildflower honey',
    'prod-113': 'Mustard oil', 'prod-114': 'Peanut oil', 'prod-115': 'Coconut oil', 'prod-116': 'Sesame oil',
    'prod-117': 'Olive oil', 'prod-118': 'Sunflower oil', 'prod-119': 'Chia seed', 'prod-120': 'Flax',
    'prod-121': 'Pepita', 'prod-122': 'Sunflower seed', 'prod-123': 'Watermelon seed', 'prod-124': 'Hemp',
    'prod-125': 'Sesame', 'prod-126': 'Basil', 'prod-127': 'Almond oil', 'prod-128': 'Safflower'
  };

  let photoCache = (() => {
    try {
      return JSON.parse(localStorage.getItem(PHOTO_CACHE_KEY) || '{}') || {};
    } catch {
      return {};
    }
  })();

  function savePhotoCache() {
    try {
      localStorage.setItem(PHOTO_CACHE_KEY, JSON.stringify(photoCache));
    } catch (e) {
      // Ignore storage quota issues
    }
  }

  function applyRealPhotoToDOM(productId, url) {
    document.querySelectorAll(`img[data-prod-img="${productId}"]`).forEach((img) => {
      if (img.src !== url) img.src = url;
    });
  }

  async function fetchCommonsFallbackPhoto(product) {
    const cleanName = product.name.replace(/\(.*?\)/g, '').trim();
    const queries = [cleanName, `${cleanName} ${product.category}`];
    for (const q of queries) {
      try {
        const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(q + ' filetype:bitmap')}&gsrlimit=3&prop=imageinfo&iiprop=url|mime&iiurlwidth=600&format=json&origin=*`;
        const res = await fetch(url);
        if (!res.ok) continue;
        const data = await res.json();
        const pages = Object.values(data?.query?.pages || {});
        for (const pg of pages) {
          const info = pg.imageinfo?.[0];
          const src = info?.thumburl || info?.url;
          if (src && !/\.svg($|\?)/i.test(src)) {
            photoCache[product.id] = src;
            savePhotoCache();
            applyRealPhotoToDOM(product.id, src);
            return true;
          }
        }
      } catch {
        // Offline or network blocked; keep SVG fallback
      }
    }
    return false;
  }

  async function hydrateRealProductPhotos() {
    if (typeof fetch !== 'function') return;

    const missing = state.products.filter((p) => !photoCache[p.id]);
    if (!missing.length) return;

    // 1. Batch Wikipedia PageImages requests (45 titles per batch)
    const wikiBatchItems = missing.filter((p) => PRODUCT_WIKI_TITLES[p.id]);
    const batchSize = 45;
    for (let i = 0; i < wikiBatchItems.length; i += batchSize) {
      const slice = wikiBatchItems.slice(i, i + batchSize);
      const titles = [...new Set(slice.map((p) => PRODUCT_WIKI_TITLES[p.id]))].join('|');
      try {
        const apiUrl = `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&piprop=thumbnail&pithumbsize=800&redirects=1&format=json&origin=*&titles=${encodeURIComponent(titles)}`;
        const res = await fetch(apiUrl);
        if (!res.ok) continue;
        const data = await res.json();
        const redirects = {};
        (data?.query?.redirects || []).forEach((r) => {
          redirects[r.from.toLowerCase()] = r.to.toLowerCase();
        });
        const normalized = {};
        (data?.query?.normalized || []).forEach((n) => {
          normalized[n.from.toLowerCase()] = n.to.toLowerCase();
        });

        const titleToThumb = {};
        Object.values(data?.query?.pages || {}).forEach((pg) => {
          const src = pg.thumbnail?.source;
          if (src && !/\.svg($|\?)/i.test(src)) {
            titleToThumb[(pg.title || '').toLowerCase()] = src;
          }
        });

        slice.forEach((p) => {
          let key = PRODUCT_WIKI_TITLES[p.id].toLowerCase();
          if (normalized[key]) key = normalized[key];
          if (redirects[key]) key = redirects[key];
          if (titleToThumb[key]) {
            photoCache[p.id] = titleToThumb[key];
            applyRealPhotoToDOM(p.id, titleToThumb[key]);
          }
        });
        savePhotoCache();
      } catch {
        // Ignore network errors
      }
    }

    // 2. For any remaining products without a photo (or custom seller items), query Wikimedia Commons
    const stillMissing = state.products.filter((p) => !photoCache[p.id]);
    const concurrency = 6;
    for (let i = 0; i < stillMissing.length; i += concurrency) {
      const group = stillMissing.slice(i, i + concurrency);
      await Promise.all(group.map((p) => fetchCommonsFallbackPhoto(p)));
    }
  }

  async function hydrateHeroBackground() {
    // Sunlit green farm motion background is rendered via CSS.
  }

  /* ========================================================================
     REAL PHOTOGRAPHY FALLBACKS + OFFLINE STUDIO CARD
     ======================================================================== */
  const CATEGORY_REAL_FALLBACKS = {
    Fruits: 'https://images.unsplash.com/photo-1514995669114-6081e934b693?auto=format&fit=crop&w=800&q=80',
    Vegetables: 'https://images.unsplash.com/photo-1557844352-761f2565b576?auto=format&fit=crop&w=800&q=80',
    Grains: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80',
    Pulses: 'https://images.unsplash.com/photo-1569322374042-55907cf28706?auto=format&fit=crop&w=800&q=80',
    Spices: 'https://images.unsplash.com/photo-1709719263442-187a66437ecd?auto=format&fit=crop&w=800&q=80',
    'Dry Fruits': 'https://images.unsplash.com/photo-1569322374042-55907cf28706?auto=format&fit=crop&w=800&q=80',
    'Dairy & Honey': 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
    'Oils & Seeds': 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80'
  };

  const artCache = new Map();

  function getProductImage(product) {
    if (photoCache[product.id]) return photoCache[product.id];
    if (CATEGORY_REAL_FALLBACKS[product.category]) return CATEGORY_REAL_FALLBACKS[product.category];
    return getProductArtworkFallback(product);
  }

  function getProductArtworkFallback(product) {
    const key = `${product.id}_${product.artType}_${(product.colors || []).join('_')}`;
    if (artCache.has(key)) return artCache.get(key);

    const c = product.colors || ['#E65100', '#FFB300', '#2E7D32', '#FFF8E1', '#FFE0B2'];
    const [p1, p2, acc, bg1, bg2] = c;
    const shape = renderArtworkShape(product.artType || 'fruit', p1, p2, acc);
    const catBadge = (product.category || 'FARM').toUpperCase();

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
        <radialGradient id="spot" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="mainGrad" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stop-color="${p2}"/>
          <stop offset="100%" stop-color="${p1}"/>
        </linearGradient>
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" flood-color="#163828" flood-opacity="0.18"/>
        </filter>
      </defs>
      <rect width="400" height="300" fill="url(#bg)"/>
      <circle cx="200" cy="142" r="130" fill="url(#spot)"/>
      <ellipse cx="200" cy="236" rx="96" ry="18" fill="#163828" opacity="0.12"/>
      <g filter="url(#softShadow)">${shape}</g>
      <text x="20" y="280" font-family="sans-serif" font-size="11" font-weight="700" fill="#163828" opacity="0.45" letter-spacing="1.5">${escapeXml(catBadge)} • CROP 2MARKET</text>
    </svg>`;

    const uri = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
    artCache.set(key, uri);
    return uri;
  }

  function renderArtworkShape(type, p1, p2, acc) {
    switch (type) {
      case 'mango':
        return `
          <path d="M160 85 C120 115, 118 195, 175 218 C222 236, 268 195, 258 138 C248 86, 195 66, 160 85 Z" fill="url(#mainGrad)"/>
          <path d="M202 74 C216 52, 246 48, 258 64 C240 76, 218 82, 202 74 Z" fill="${acc}"/>
          <path d="M196 76 C198 62, 206 54, 212 52" stroke="#5D4037" stroke-width="4" fill="none" stroke-linecap="round"/>
          <ellipse cx="168" cy="122" rx="14" ry="26" transform="rotate(-22 168 122)" fill="#fff" opacity="0.26"/>`;
      case 'apple':
        return `
          <path d="M200 104 C162 82, 118 112, 126 168 C134 218, 174 232, 200 220 C226 232, 266 218, 274 168 C282 112, 238 82, 200 104 Z" fill="url(#mainGrad)"/>
          <path d="M200 104 C202 82, 212 68, 222 64" stroke="#5D4037" stroke-width="5" fill="none" stroke-linecap="round"/>
          <path d="M206 84 C228 66, 256 72, 254 92 C236 98, 216 96, 206 84 Z" fill="${acc}"/>
          <ellipse cx="160" cy="136" rx="11" ry="22" transform="rotate(-18 160 136)" fill="#fff" opacity="0.3"/>`;
      case 'citrus':
        return `
          <circle cx="186" cy="154" r="64" fill="url(#mainGrad)"/>
          <circle cx="242" cy="176" r="44" fill="${p2}"/>
          <circle cx="242" cy="176" r="35" fill="#FFF8E1"/>
          <path d="M242 141 L242 211 M207 176 L277 176 M218 152 L266 200 M266 152 L218 200" stroke="${p2}" stroke-width="3"/>
          <circle cx="242" cy="176" r="32" fill="${p1}" opacity="0.25"/>
          <path d="M186 90 C206 68, 236 72, 238 92 C218 98, 198 98, 186 90 Z" fill="${acc}"/>`;
      case 'banana':
        return `
          <path d="M122 178 C154 226, 236 226, 278 152 C286 138, 282 122, 270 118 C258 114, 248 134, 222 158 C190 186, 152 182, 130 162 C118 152, 114 166, 122 178 Z" fill="url(#mainGrad)"/>
          <path d="M138 152 C168 196, 238 194, 268 124 C272 114, 264 102, 254 104 C244 106, 234 128, 212 146 C186 168, 158 160, 144 142 C136 134, 132 144, 138 152 Z" fill="${p2}"/>
          <rect x="258" y="96" width="14" height="14" rx="4" fill="#5D4037"/>`;
      case 'grapes':
        return `
          <path d="M200 66 L200 98" stroke="#5D4037" stroke-width="5" stroke-linecap="round"/>
          <path d="M200 84 C174 62, 146 74, 156 96 C174 102, 192 94, 200 84 Z" fill="${acc}"/>
          <circle cx="172" cy="122" r="22" fill="${p1}"/><circle cx="204" cy="118" r="22" fill="${p2}"/><circle cx="232" cy="126" r="21" fill="${p1}"/>
          <circle cx="182" cy="152" r="22" fill="${p2}"/><circle cx="216" cy="150" r="22" fill="${p1}"/>
          <circle cx="196" cy="182" r="22" fill="${p1}"/><circle cx="222" cy="180" r="20" fill="${p2}"/>
          <circle cx="206" cy="210" r="19" fill="${p1}"/>
          <circle cx="166" cy="114" r="5" fill="#fff" opacity="0.35"/><circle cx="198" cy="110" r="5" fill="#fff" opacity="0.35"/>`;
      case 'berry':
        return `
          <path d="M150 132 C144 176, 178 224, 200 228 C222 224, 256 176, 250 132 C246 106, 224 98, 200 104 C176 98, 154 106, 150 132 Z" fill="url(#mainGrad)"/>
          <path d="M168 106 L186 86 L200 102 L214 86 L232 106 L210 112 L200 100 L190 112 Z" fill="${acc}"/>
          <circle cx="178" cy="144" r="2.5" fill="#FFF8E1"/><circle cx="202" cy="138" r="2.5" fill="#FFF8E1"/><circle cx="224" cy="146" r="2.5" fill="#FFF8E1"/>
          <circle cx="188" cy="172" r="2.5" fill="#FFF8E1"/><circle cx="212" cy="172" r="2.5" fill="#FFF8E1"/><circle cx="200" cy="198" r="2.5" fill="#FFF8E1"/>`;
      case 'melon':
        return `
          <path d="M118 176 A82 82 0 0 0 282 176 Z" fill="${acc}"/>
          <path d="M128 176 A72 72 0 0 0 272 176 Z" fill="#FFF8E1"/>
          <path d="M136 176 A64 64 0 0 0 264 176 Z" fill="url(#mainGrad)"/>
          <circle cx="176" cy="198" r="3" fill="#263238"/><circle cx="200" cy="206" r="3" fill="#263238"/><circle cx="224" cy="198" r="3" fill="#263238"/>`;
      case 'tomato':
        return `
          <ellipse cx="200" cy="162" rx="68" ry="58" fill="url(#mainGrad)"/>
          <path d="M174 108 L194 94 L200 76 L208 94 L228 108 L206 112 L200 124 L194 112 Z" fill="${acc}"/>
          <ellipse cx="164" cy="142" rx="12" ry="20" transform="rotate(-25 164 142)" fill="#fff" opacity="0.28"/>`;
      case 'leafy':
        return `
          <path d="M198 228 C142 204, 124 128, 174 84 C196 114, 206 164, 198 228 Z" fill="${p1}"/>
          <path d="M202 228 C258 204, 276 128, 226 84 C204 114, 194 164, 202 228 Z" fill="${p2}"/>
          <path d="M200 232 C164 192, 166 118, 200 72 C234 118, 236 192, 200 232 Z" fill="${acc}"/>
          <path d="M200 232 L200 98" stroke="#E8F5E9" stroke-width="4" stroke-linecap="round"/>`;
      case 'root':
        return `
          <path d="M168 112 C162 150, 184 218, 200 234 C216 218, 238 150, 232 112 C228 96, 172 96, 168 112 Z" fill="url(#mainGrad)"/>
          <path d="M190 98 C178 72, 162 64, 152 72 M200 96 L200 60 M210 98 C222 72, 238 64, 248 72" stroke="${acc}" stroke-width="6" fill="none" stroke-linecap="round"/>
          <path d="M180 138 L206 138 M188 164 L214 164 M194 190 L208 190" stroke="#fff" stroke-width="3" opacity="0.35" stroke-linecap="round"/>`;
      case 'onion':
        return `
          <path d="M200 72 C192 98, 134 122, 138 176 C142 218, 174 226, 200 226 C226 226, 258 218, 262 176 C266 122, 208 98, 200 72 Z" fill="url(#mainGrad)"/>
          <path d="M200 78 C174 120, 168 182, 200 224 C232 182, 226 120, 200 78 Z" fill="${p2}" opacity="0.35"/>
          <path d="M194 72 L200 56 L206 72" stroke="${acc}" stroke-width="4" fill="none"/>`;
      case 'grain':
        return `
          <path d="M128 168 C128 214, 160 228, 200 228 C240 228, 272 214, 272 168 Z" fill="#6D4C41"/>
          <ellipse cx="200" cy="168" rx="72" ry="20" fill="#8D6E63"/>
          <path d="M138 164 C158 120, 242 120, 262 164 C232 180, 168 180, 138 164 Z" fill="url(#mainGrad)"/>
          <ellipse cx="176" cy="150" rx="7" ry="3" transform="rotate(-20 176 150)" fill="#fff" opacity="0.5"/>
          <ellipse cx="208" cy="144" rx="8" ry="3" transform="rotate(15 208 144)" fill="#fff" opacity="0.5"/>
          <ellipse cx="224" cy="156" rx="7" ry="3" transform="rotate(-10 224 156)" fill="#fff" opacity="0.5"/>
          <path d="M244 128 C264 98, 278 78, 286 64" stroke="${acc}" stroke-width="4" stroke-linecap="round"/>`;
      case 'pulse':
        return `
          <path d="M124 164 C124 214, 158 228, 200 228 C242 228, 276 214, 276 164 Z" fill="#4E342E"/>
          <ellipse cx="200" cy="164" rx="76" ry="22" fill="#795548"/>
          <path d="M132 160 C162 124, 238 124, 268 160 C238 178, 162 178, 132 160 Z" fill="url(#mainGrad)"/>
          <circle cx="172" cy="152" r="7" fill="${p2}"/><circle cx="192" cy="145" r="7" fill="${acc}"/><circle cx="212" cy="148" r="7" fill="${p2}"/>
          <circle cx="228" cy="155" r="7" fill="${p1}"/><circle cx="182" cy="160" r="6" fill="${acc}"/><circle cx="204" cy="162" r="6" fill="${p1}"/>`;
      case 'spice_pods':
        return `
          <ellipse cx="164" cy="166" rx="36" ry="18" transform="rotate(-24 164 166)" fill="${p1}"/>
          <ellipse cx="226" cy="154" rx="38" ry="18" transform="rotate(22 226 154)" fill="${p2}"/>
          <ellipse cx="196" cy="196" rx="34" ry="16" transform="rotate(-8 196 196)" fill="${acc}"/>
          <circle cx="152" cy="130" r="10" fill="${p2}"/><circle cx="246" cy="194" r="9" fill="${p1}"/>`;
      case 'spice_powder':
        return `
          <path d="M126 172 C126 214, 160 228, 200 228 C240 228, 274 214, 274 172 Z" fill="#3E2723"/>
          <path d="M138 168 L200 96 L262 168 C228 182, 172 182, 138 168 Z" fill="url(#mainGrad)"/>
          <path d="M200 96 L236 168 C216 174, 198 174, 186 172 Z" fill="${p1}" opacity="0.4"/>`;
      case 'nuts':
        return `
          <ellipse cx="166" cy="156" rx="28" ry="40" transform="rotate(-20 166 156)" fill="${p1}"/>
          <ellipse cx="232" cy="152" rx="28" ry="40" transform="rotate(24 232 152)" fill="${p2}"/>
          <ellipse cx="200" cy="186" rx="26" ry="38" transform="rotate(4 200 186)" fill="${acc}"/>
          <ellipse cx="160" cy="144" rx="8" ry="16" transform="rotate(-20 160 144)" fill="#fff" opacity="0.22"/>`;
      case 'honey_jar':
        return `
          <rect x="148" y="106" width="104" height="122" rx="22" fill="#FFF8E1" stroke="#D7CCC8" stroke-width="3"/>
          <rect x="154" y="128" width="92" height="92" rx="16" fill="url(#mainGrad)"/>
          <rect x="156" y="84" width="88" height="26" rx="8" fill="${acc}"/>
          <rect x="166" y="152" width="68" height="36" rx="6" fill="#FFFFFF" opacity="0.9"/>
          <path d="M178 166 H222 M186 176 H214" stroke="#5D4037" stroke-width="3" stroke-linecap="round"/>`;
      case 'dairy_bottle':
        return `
          <path d="M174 86 L226 86 L234 128 L234 218 C234 226, 226 232, 218 232 L182 232 C174 232, 166 226, 166 218 L166 128 Z" fill="url(#mainGrad)" stroke="#CFD8DC" stroke-width="3"/>
          <rect x="172" y="72" width="56" height="18" rx="5" fill="${acc}"/>
          <rect x="172" y="148" width="56" height="44" rx="6" fill="${p2}" opacity="0.9"/>
          <circle cx="200" cy="170" r="10" fill="#fff" opacity="0.8"/>`;
      case 'oil_bottle':
        return `
          <path d="M186 68 L214 68 L216 106 L238 134 L238 220 C238 228, 230 232, 222 232 L178 232 C170 232, 162 228, 162 220 L162 134 L184 106 Z" fill="url(#mainGrad)"/>
          <rect x="184" y="56" width="32" height="14" rx="4" fill="#5D4037"/>
          <rect x="170" y="148" width="60" height="48" rx="6" fill="#FAF8F3"/>
          <circle cx="200" cy="172" r="12" fill="${acc}"/>`;
      default:
        return `
          <circle cx="200" cy="158" r="62" fill="url(#mainGrad)"/>
          <path d="M200 96 C218 72, 248 76, 244 98 C226 104, 208 102, 200 96 Z" fill="${acc}"/>`;
    }
  }

  /* ========================================================================
     128 AUTHENTIC PRODUCTS GENERATOR (16 IN EACH OF 8 CATEGORIES)
     ======================================================================== */
  function createInitialProducts() {
    const rawCatalog = [
      // 1. FRUITS (16)
      ['Fruits', 'Ratnagiri Alphonso Mango', 480, 600, '1 Dozen', 'Ratnagiri, Maharashtra', 'f1', true, 'mango', ['#E65100', '#FFB300', '#2E7D32', '#FFF8E1', '#FFE0B2'], 'GI-tagged golden saffron-fleshed mangoes, naturally hay-ripened without carbide.'],
      ['Fruits', 'Kashmir Honeycrisp Apple', 260, 320, '1 kg', 'Pampore, Kashmir', 'f4', true, 'apple', ['#B71C1C', '#EF5350', '#2E7D32', '#FFEBEE', '#FCE4EC'], 'High-altitude crisp Himalayan apples packed with sweet orchard juice.'],
      ['Fruits', 'Robusta Yelakki Banana', 95, 120, '1 kg', 'Coorg, Karnataka', 'f2', true, 'banana', ['#F57F17', '#FDD835', '#33691E', '#FFFDE7', '#FFF9C4'], 'Naturally sweet, potassium-rich farm bananas harvested green and ripened naturally.'],
      ['Fruits', 'Nagpur Mandarin Orange', 140, 180, '1 kg', 'Nagpur, Maharashtra', 'f1', false, 'citrus', ['#E65100', '#FB8C00', '#2E7D32', '#FFF3E0', '#FFE0B2'], 'Thin-skinned, easy-peel Nagpur oranges bursting with vitamin C and tangy sweetness.'],
      ['Fruits', 'Nashik Black Seedless Grapes', 150, 190, '500 g', 'Nashik, Maharashtra', 'f1', true, 'grapes', ['#4A148C', '#7B1FA2', '#2E7D32', '#F3E5F5', '#E1BEE7'], 'Crunchy, antioxidant-rich black grapes grown on trellis vineyards.'],
      ['Fruits', 'Mahabaleshwar Strawberry', 220, 280, '400 g', 'Ratnagiri, Maharashtra', 'f1', true, 'berry', ['#C62828', '#E53935', '#2E7D32', '#FFEBEE', '#FFCDD2'], 'Handpicked ruby-red hill strawberries delivered in ventilated punnets.'],
      ['Fruits', 'Bhagwa Pomegranate', 210, 260, '1 kg', 'Latur, Maharashtra', 'f6', true, 'apple', ['#880E4F', '#D81B60', '#33691E', '#FCE4EC', '#F8BBD0'], 'Deep crimson arils with soft edible seeds and high polyphenol content.'],
      ['Fruits', 'Coorg Sweet Mandarin', 165, 200, '1 kg', 'Coorg, Karnataka', 'f2', true, 'citrus', ['#EF6C00', '#FFA726', '#1B5E20', '#FFF3E0', '#FFE0B2'], 'Shade-grown Western Ghats citrus harvested at peak sugar-acid balance.'],
      ['Fruits', 'Allahabad Pink Guava', 110, 140, '1 kg', 'Ludhiana, Punjab', 'f3', true, 'apple', ['#AD1457', '#66BB6A', '#2E7D32', '#E8F5E9', '#FCE4EC'], 'Fragrant pink-fleshed winter guavas rich in dietary fiber and lycopene.'],
      ['Fruits', 'Pink Dragon Fruit', 240, 310, '2 Pcs', 'Junagadh, Gujarat', 'f5', true, 'berry', ['#AD1457', '#EC407A', '#558B2F', '#FCE4EC', '#F8BBD0'], 'Vibrant magenta-fleshed pitaya grown using drip irrigation in solar farms.'],
      ['Fruits', 'Himachal Green Kiwi', 190, 240, '500 g', 'Pampore, Kashmir', 'f4', false, 'melon', ['#558B2F', '#8BC34A', '#33691E', '#F1F8E9', '#DCEDC8'], 'Zesty emerald-fleshed kiwis packed with enzymes and vitamin C.'],
      ['Fruits', 'Vazhakulam Honey Pineapple', 130, 165, '1 Pc', 'Idukki, Kerala', 'f2', true, 'citrus', ['#F9A825', '#FDD835', '#2E7D32', '#FFFDE7', '#FFF9C4'], 'GI-tagged Kerala pineapple renowned for zero tongue bite and honey aroma.'],
      ['Fruits', 'Red Lady Papaya', 85, 110, '1 kg', 'Latur, Maharashtra', 'f6', true, 'melon', ['#E65100', '#FF7043', '#2E7D32', '#FFF3E0', '#FFCCBC'], 'Sweet, creamy orange-red papaya naturally rich in papain enzyme.'],
      ['Fruits', 'Honeydew Muskmelon', 90, 120, '1 Pc', 'Ludhiana, Punjab', 'f3', false, 'melon', ['#EF6C00', '#FFB74D', '#558B2F', '#FFF8E1', '#FFE0B2'], 'Aromatic river-bed muskmelon chilled prior to cold-chain dispatch.'],
      ['Fruits', 'Custard Apple (Sitaphal)', 175, 220, '1 kg', 'Latur, Maharashtra', 'f6', true, 'apple', ['#33691E', '#8BC34A', '#558B2F', '#F1F8E9', '#DCEDC8'], 'Creamy granular pulp packed with natural sweetness from rain-fed orchards.'],
      ['Fruits', 'Fresh Poona Fig (Anjeer)', 290, 360, '500 g', 'Ratnagiri, Maharashtra', 'f1', true, 'onion', ['#4A148C', '#8E24AA', '#33691E', '#F3E5F5', '#E1BEE7'], 'Delicate purple figs harvested at dawn and cushioned in biodegradable trays.'],

      // 2. VEGETABLES (16)
      ['Vegetables', 'Desi Vine-Ripened Tomato', 55, 75, '1 kg', 'Nashik, Maharashtra', 'f1', true, 'tomato', ['#C62828', '#EF5350', '#2E7D32', '#FFEBEE', '#FFCDD2'], 'Juicy heirloom tomatoes bursting with tangy umami flavor for curries and salads.'],
      ['Vegetables', 'Nashik Red Onion', 60, 80, '1 kg', 'Nashik, Maharashtra', 'f1', false, 'onion', ['#6A1B9A', '#AB47BC', '#558B2F', '#F3E5F5', '#E1BEE7'], 'Firm, pungent red onions cured naturally in ventilated bamboo sheds.'],
      ['Vegetables', 'Ooty Nilgiri Hill Potato', 68, 90, '1 kg', 'Ooty, Tamil Nadu', 'f2', true, 'onion', ['#8D6E63', '#D7CCC8', '#33691E', '#EFEBE9', '#D7CCC8'], 'Low-sugar, earthy hill potatoes ideal for roasting, mashing, and curries.'],
      ['Vegetables', 'Organic Baby Spinach (Palak)', 45, 65, '250 g', 'Ludhiana, Punjab', 'f3', true, 'leafy', ['#1B5E20', '#43A047', '#66BB6A', '#E8F5E9', '#C8E6C9'], 'Hydro-washed tender green leaves harvested early morning with zero pesticide spray.'],
      ['Vegetables', 'Nilgiri Fresh Broccoli', 95, 125, '1 Head', 'Ooty, Tamil Nadu', 'f2', true, 'leafy', ['#1B5E20', '#2E7D32', '#81C784', '#E8F5E9', '#DCEDC8'], 'Tight, vibrant emerald florets rich in sulforaphane and plant protein.'],
      ['Vegetables', 'Seedless English Cucumber', 65, 85, '500 g', 'Latur, Maharashtra', 'f6', true, 'leafy', ['#2E7D32', '#66BB6A', '#A5D6A7', '#E8F5E9', '#F1F8E9'], 'Crisp, hydrating polyhouse cucumbers with thin edible skin.'],
      ['Vegetables', 'Tri-Color Bell Peppers', 145, 185, '500 g', 'Ooty, Tamil Nadu', 'f2', true, 'tomato', ['#D84315', '#FBC02D', '#2E7D32', '#FFF8E1', '#FFECB3'], 'Crunchy red, yellow, and green capsicums grown in temperature-controlled farms.'],
      ['Vegetables', 'Tender Green Okra (Bhindi)', 70, 90, '500 g', 'Junagadh, Gujarat', 'f5', true, 'leafy', ['#2E7D32', '#4CAF50', '#8BC34A', '#E8F5E9', '#DCEDC8'], 'Young, snap-tender okra pods picked daily before fibrous maturity.'],
      ['Vegetables', 'Purple Glossy Eggplant', 60, 80, '500 g', 'Latur, Maharashtra', 'f6', false, 'onion', ['#4A148C', '#7B1FA2', '#2E7D32', '#F3E5F5', '#E1BEE7'], 'Velvety brinjals perfect for smoky bharta and stuffed traditional recipes.'],
      ['Vegetables', 'Snow-White Cauliflower', 75, 95, '1 Head', 'Ludhiana, Punjab', 'f3', true, 'leafy', ['#558B2F', '#AED581', '#FFFDE7', '#F1F8E9', '#E8F5E9'], 'Compact, pesticide-free florets protected naturally by outer wrapper leaves.'],
      ['Vegetables', 'Ooty Sweet Red Carrot', 72, 95, '500 g', 'Ooty, Tamil Nadu', 'f2', true, 'root', ['#D84315', '#FF7043', '#2E7D32', '#FFF3E0', '#FFCCBC'], 'Crisp, beta-carotene rich carrots freshly pulled from sandy loam soil.'],
      ['Vegetables', 'French String Beans', 85, 110, '500 g', 'Coorg, Karnataka', 'f2', true, 'leafy', ['#1B5E20', '#4CAF50', '#81C784', '#E8F5E9', '#C8E6C9'], 'Slender, vibrant green pods with zero stringiness and sweet crunch.'],
      ['Vegetables', 'Tender Bottle Gourd (Lauki)', 50, 68, '1 Pc', 'Ludhiana, Punjab', 'f3', true, 'root', ['#558B2F', '#9CCC65', '#33691E', '#F1F8E9', '#DCEDC8'], 'Cooling, hydrating trellis-grown lauki harvested young for delicate cooking.'],
      ['Vegetables', 'Desi Bitter Gourd (Karela)', 68, 90, '500 g', 'Junagadh, Gujarat', 'f5', true, 'leafy', ['#1B5E20', '#43A047', '#2E7D32', '#E8F5E9', '#C8E6C9'], 'Nutrient-dense ridged karela valued for blood-sugar balance and crisp stir-fries.'],
      ['Vegetables', 'Golden Sweet Corn Cobs', 80, 105, '3 Pcs', 'Ludhiana, Punjab', 'f3', false, 'root', ['#F57F17', '#FDD835', '#2E7D32', '#FFFDE7', '#FFF9C4'], 'Milky-sweet kernels wrapped in fresh green husks to lock in moisture.'],
      ['Vegetables', 'Snow-Mountain Garlic Bulbs', 160, 210, '250 g', 'Pampore, Kashmir', 'f4', true, 'onion', ['#BDBDBD', '#F5F5F5', '#6D4C41', '#FAFAFA', '#EFEBE9'], 'Pungent, medicinal Himalayan garlic packed with allicin and essential oils.'],

      // 3. GRAINS (16)
      ['Grains', '2-Year Aged Basmati Rice', 240, 295, '1 kg', 'Ludhiana, Punjab', 'f3', true, 'grain', ['#F5F5DC', '#FFFDE7', '#C5E1A5', '#FFF8E1', '#F5EFE6'], 'Extra-long slender Himalayan foothills basmati aged 24 months for fluffy aroma.'],
      ['Grains', 'Sona Masoori Raw Rice', 135, 170, '1 kg', 'Guntur, Andhra Pradesh', 'f6', false, 'grain', ['#FFF8E1', '#FFFFFF', '#AED581', '#FAFAFA', '#FFF8E1'], 'Lightweight, low-starch everyday rice with delicate floral texture.'],
      ['Grains', 'MP Sharbati Whole Wheat', 110, 140, '1 kg', 'Latur, Maharashtra', 'f6', true, 'grain', ['#D4A373', '#E9C46A', '#8D6E63', '#FFF8E1', '#FAEDCD'], 'Golden-amber rain-fed wheat grains yielding soft, sweet-tasting rotis for hours.'],
      ['Grains', 'Khapli (Emmer) Heritage Wheat', 175, 220, '1 kg', 'Ratnagiri, Maharashtra', 'f1', true, 'grain', ['#BC6C25', '#DDA15E', '#606C38', '#FEFAE0', '#FAEDCD'], 'Ancient low-gluten dicoccum wheat rich in fiber and slow-release energy.'],
      ['Grains', 'Organic White Quinoa', 290, 360, '500 g', 'Pampore, Kashmir', 'f4', true, 'grain', ['#E6CCB2', '#EDE0D4', '#7F5539', '#FAF8F3', '#EDE0D4'], 'Saponin-washed complete plant protein grain with all 9 essential amino acids.'],
      ['Grains', 'Desert Pearl Millet (Bajra)', 95, 125, '1 kg', 'Junagadh, Gujarat', 'f5', true, 'grain', ['#7F8C8D', '#B0BEC5', '#558B2F', '#ECEFF1', '#CFD8DC'], 'Warming, iron-rich winter millet grown in mineral-dense dryland farms.'],
      ['Grains', 'Sprouted Finger Millet (Ragi)', 125, 160, '1 kg', 'Coorg, Karnataka', 'f2', true, 'grain', ['#5D4037', '#8D6E63', '#33691E', '#EFEBE9', '#D7CCC8'], 'Calcium powerhouse grain stone-cleaned and sun-dried on granite beds.'],
      ['Grains', 'White Sorghum (Jowar)', 105, 135, '1 kg', 'Latur, Maharashtra', 'f6', true, 'grain', ['#E0C097', '#F5EBE0', '#6D4C41', '#FAF8F3', '#F5EBE0'], 'Gluten-free heart-friendly millet harvested without chemical defoliants.'],
      ['Grains', 'Golden Foxtail Millet (Kangni)', 140, 180, '1 kg', 'Guntur, Andhra Pradesh', 'f6', true, 'grain', ['#E6B800', '#FFD54F', '#558B2F', '#FFFDE7', '#FFF8E1'], 'Low-GI smart carb ideal for upma, pulao, and diabetic-friendly diets.'],
      ['Grains', 'Jumbo Steel-Cut Rolled Oats', 195, 250, '1 kg', 'Ludhiana, Punjab', 'f3', true, 'grain', ['#D7CCC8', '#EFEBE9', '#8D6E63', '#FAF8F3', '#EFEBE9'], 'Whole-grain steamed & rolled oats retaining bran fiber and beta-glucan.'],
      ['Grains', 'Unpolished Brown Basmati', 210, 265, '1 kg', 'Ludhiana, Punjab', 'f3', true, 'grain', ['#8D6E63', '#BCAAA4', '#558B2F', '#EFEBE9', '#D7CCC8'], 'Whole-grain aromatic basmati with intact nutrient-rich germ layer.'],
      ['Grains', 'Manipur Black Forbidden Rice', 340, 420, '500 g', 'Idukki, Kerala', 'f2', true, 'grain', ['#212121', '#4A148C', '#7B1FA2', '#EDE7F6', '#D1C4E9'], 'Anthocyanin-rich heirloom chak-hao rice with nutty aroma and deep violet hue.'],
      ['Grains', 'Popping Amaranth (Rajgira)', 160, 200, '500 g', 'Nashik, Maharashtra', 'f1', true, 'grain', ['#E0C3A4', '#F5DFBB', '#8D6E63', '#FFF8E1', '#FAEDCD'], 'Tiny golden super-grain rich in lysine, calcium, and natural squalene.'],
      ['Grains', 'Himalayan Buckwheat (Kuttu)', 185, 230, '500 g', 'Pampore, Kashmir', 'f4', true, 'grain', ['#6D4C41', '#A1887F', '#33691E', '#EFEBE9', '#D7CCC8'], 'Gluten-free mountain groats loaded with rutin antioxidants.'],
      ['Grains', 'Dehusked Pearl Barley (Jau)', 115, 145, '1 kg', 'Ludhiana, Punjab', 'f3', false, 'grain', ['#D4A373', '#E6CCB2', '#6D4C41', '#FAF8F3', '#FAEDCD'], 'Cooling whole barley grains ideal for hearty soups and traditional sattu.'],
      ['Grains', 'Stone-Ground Yellow Maize', 90, 120, '1 kg', 'Ludhiana, Punjab', 'f3', true, 'grain', ['#F57F17', '#FFCA28', '#558B2F', '#FFFDE7', '#FFF8E1'], 'Sun-cured sweet corn kernels coarse-milled for makki rotis and polenta.'],

      // 4. PULSES (16)
      ['Pulses', 'Unpolished Toor Dal (Arhar)', 195, 240, '1 kg', 'Latur, Maharashtra', 'f6', true, 'pulse', ['#E65100', '#FFB300', '#F57F17', '#FFF8E1', '#FFE0B2'], 'Zero-oil, zero-marble-powder farm-milled pigeon peas with rich buttery taste.'],
      ['Pulses', 'Organic Yellow Moong Dal', 175, 215, '1 kg', 'Latur, Maharashtra', 'f6', true, 'pulse', ['#F9A825', '#FDD835', '#F57F17', '#FFFDE7', '#FFF9C4'], 'Quick-cooking, easily digestible split yellow mung harvested in single-crop fields.'],
      ['Pulses', 'Whole Green Moong', 165, 205, '1 kg', 'Junagadh, Gujarat', 'f5', true, 'pulse', ['#2E7D32', '#66BB6A', '#1B5E20', '#E8F5E9', '#C8E6C9'], 'High-germination whole green gram ideal for crisp sprouts and cheelas.'],
      ['Pulses', 'Red Masoor Dal Split', 155, 195, '1 kg', 'Ludhiana, Punjab', 'f3', false, 'pulse', ['#D84315', '#FF7043', '#BF360C', '#FBE9E7', '#FFCCBC'], 'Velvety coral-red lentils rich in iron and plant folate.'],
      ['Pulses', 'Desi Chana Dal Split', 140, 175, '1 kg', 'Latur, Maharashtra', 'f6', true, 'pulse', ['#E65100', '#FFA726', '#F57F17', '#FFF8E1', '#FFE0B2'], 'Nutty Bengal gram splits great for dals, puran poli, and homemade besan.'],
      ['Pulses', 'Bold Kabuli Chickpeas', 185, 230, '1 kg', 'Ludhiana, Punjab', 'f3', true, 'pulse', ['#D7CCC8', '#F5EBE0', '#A1887F', '#FAF8F3', '#EFEBE9'], 'Creamy large-seeded chickpeas that cook tender for hummus and chana masala.'],
      ['Pulses', 'Black Desi Kala Chana', 145, 180, '1 kg', 'Latur, Maharashtra', 'f6', true, 'pulse', ['#4E342E', '#6D4C41', '#3E2723', '#EFEBE9', '#D7CCC8'], 'High-fiber dark chickpeas prized for protein-packed snacks and curries.'],
      ['Pulses', 'Kashmiri Red Rajma', 230, 285, '1 kg', 'Pampore, Kashmir', 'f4', true, 'pulse', ['#880E4F', '#C2185B', '#4A148C', '#FCE4EC', '#F8BBD0'], 'Small, glossy crimson kidney beans that melt into creamy, thick gravy.'],
      ['Pulses', 'Himachal Chitra Rajma', 210, 260, '1 kg', 'Pampore, Kashmir', 'f4', true, 'pulse', ['#A1887F', '#D7CCC8', '#6D4C41', '#EFEBE9', '#FAF8F3'], 'Speckled mountain kidney beans prized for delicate skin and rich flavor.'],
      ['Pulses', 'Ivory Urad Dal Split (Dhuli)', 190, 235, '1 kg', 'Guntur, Andhra Pradesh', 'f6', true, 'pulse', ['#E0E0E0', '#FFFFFF', '#BDBDBD', '#FAFAFA', '#F5F5F5'], 'Pure black-gram splits ideal for crispy dosas, idlis, and fluffy vadas.'],
      ['Pulses', 'Whole Black Urad (Sabut)', 198, 245, '1 kg', 'Ludhiana, Punjab', 'f3', true, 'pulse', ['#212121', '#424242', '#616161', '#ECEFF1', '#CFD8DC'], 'Slow-simmering whole black lentils essential for authentic dal makhani.'],
      ['Pulses', 'Black-Eyed Peas (Lobia)', 150, 185, '1 kg', 'Junagadh, Gujarat', 'f5', false, 'pulse', ['#EFEBE9', '#FFF8E1', '#3E2723', '#FAF8F3', '#EFEBE9'], 'Creamy cowpeas loaded with potassium, protein, and soluble fiber.'],
      ['Pulses', 'Yellow Matar Dal (Vatana)', 130, 165, '1 kg', 'Ludhiana, Punjab', 'f3', false, 'pulse', ['#F9A825', '#FFF176', '#F57F17', '#FFFDE7', '#FFF9C4'], 'Wholesome dried yellow peas for ragda, ghugni, and comforting winter soups.'],
      ['Pulses', 'Mountain Horse Gram (Kulthi)', 160, 200, '1 kg', 'Coorg, Karnataka', 'f2', true, 'pulse', ['#5D4037', '#8D6E63', '#4E342E', '#EFEBE9', '#D7CCC8'], 'Ancient drought-hardy pulse celebrated in Ayurveda for vitality.'],
      ['Pulses', 'Sprouting Moth Beans (Matki)', 155, 195, '1 kg', 'Nashik, Maharashtra', 'f1', true, 'pulse', ['#6D4C41', '#A1887F', '#558B2F', '#EFEBE9', '#FAEDCD'], 'Earthy desert beans ideal for spicy Maharashtrian misal and salads.'],
      ['Pulses', 'Non-GMO Whole Soybeans', 140, 175, '1 kg', 'Latur, Maharashtra', 'f6', true, 'pulse', ['#E6B800', '#FFE082', '#8D6E63', '#FFFDE7', '#FFF8E1'], 'High-protein whole yellow soybeans for homemade tofu and soy milk.'],

      // 5. SPICES (16)
      ['Spices', 'Tellicherry Malabar Black Pepper', 340, 420, '250 g', 'Idukki, Kerala', 'f2', true, 'spice_pods', ['#212121', '#424242', '#558B2F', '#ECEFF1', '#E0E0E0'], 'Bold TGSEB grade peppercorns rich in piperine and warm citrus aroma.'],
      ['Spices', 'Alleppey Finger Turmeric (7% Curcumin)', 195, 245, '250 g', 'Alleppey, Kerala', 'f2', true, 'spice_powder', ['#E65100', '#FFB300', '#F57F17', '#FFF8E1', '#FFE082'], 'Sun-cured high-curcumin heirloom turmeric stone-ground at low heat.'],
      ['Spices', 'Pampore Kashmiri Saffron (Kesar)', 690, 850, '2 g', 'Pampore, Kashmir', 'f4', true, 'spice_pods', ['#B71C1C', '#E53935', '#FFB300', '#FFEBEE', '#FFF8E1'], 'Grade-A1 Mongra crimson stigmas hand-harvested in misty autumn mornings.'],
      ['Spices', 'Idukki Bold Green Cardamom (8mm)', 460, 560, '100 g', 'Idukki, Kerala', 'f2', true, 'spice_pods', ['#2E7D32', '#66BB6A', '#9CCC65', '#E8F5E9', '#DCEDC8'], 'Aromatic emerald pods packed with sweet cineole essential oils.'],
      ['Spices', 'Ceylon True Cinnamon Quills', 260, 320, '100 g', 'Munnar, Kerala', 'f2', true, 'spice_pods', ['#8D6E63', '#BCAAA4', '#5D4037', '#EFEBE9', '#D7CCC8'], 'Delicate, paper-thin sweet Alba quills with ultra-low coumarin levels.'],
      ['Spices', 'Kanyakumari Whole Cloves', 280, 340, '100 g', 'Idukki, Kerala', 'f2', true, 'spice_pods', ['#3E2723', '#6D4C41', '#8D6E63', '#EFEBE9', '#D7CCC8'], 'Oil-rich aromatic flower buds hand-sorted for high eugenol potency.'],
      ['Spices', 'Guntur Sannam Red Chilli', 165, 210, '250 g', 'Guntur, Andhra Pradesh', 'f6', false, 'spice_pods', ['#B71C1C', '#E53935', '#2E7D32', '#FFEBEE', '#FFCDD2'], 'Vibrant sun-dried whole chillies offering balanced fiery heat and color.'],
      ['Spices', 'Unjha Aromatic Cumin Seeds', 180, 225, '250 g', 'Junagadh, Gujarat', 'f5', true, 'spice_pods', ['#6D4C41', '#A1887F', '#5D4037', '#EFEBE9', '#FAEDCD'], 'Bold, oil-rich jeera seeds delivering instant smoky depth when tempered.'],
      ['Spices', 'Kota Green Coriander Seeds', 120, 155, '250 g', 'Latur, Maharashtra', 'f6', true, 'spice_pods', ['#795548', '#AED581', '#8D6E63', '#F1F8E9', '#EFEBE9'], 'Parrot-green dhania seeds bursting with bright lemony citrus notes.'],
      ['Spices', 'Small Black Mustard Seeds (Rai)', 95, 125, '250 g', 'Junagadh, Gujarat', 'f5', false, 'spice_pods', ['#263238', '#455A64', '#37474F', '#ECEFF1', '#CFD8DC'], 'Pungent popping seeds essential for South & West Indian tadkas.'],
      ['Spices', 'Golden Fenugreek Seeds (Methi)', 105, 135, '250 g', 'Junagadh, Gujarat', 'f5', true, 'spice_powder', ['#C68B59', '#E6B800', '#8D6E63', '#FFF8E1', '#FAEDCD'], 'Bitter-sweet maple-scented seeds prized for digestion and pickles.'],
      ['Spices', 'Whole Star Anise (Chakri Phool)', 245, 300, '100 g', 'Idukki, Kerala', 'f2', true, 'spice_pods', ['#5D4037', '#8D6E63', '#4E342E', '#EFEBE9', '#D7CCC8'], 'Eight-pointed spice stars lending sweet licorice warmth to biryanis and chai.'],
      ['Spices', 'Whole Nutmeg with Mace (Jaiphal)', 290, 355, '100 g', 'Idukki, Kerala', 'f2', true, 'nuts', ['#6D4C41', '#D84315', '#8D6E63', '#FBE9E7', '#EFEBE9'], 'Freshly harvested nutmeg kernels paired with vibrant crimson javitri blades.'],
      ['Spices', 'Lucknowi Sweet Fennel (Saunf)', 155, 195, '250 g', 'Junagadh, Gujarat', 'f5', true, 'spice_pods', ['#558B2F', '#9CCC65', '#33691E', '#F1F8E9', '#DCEDC8'], 'Slender emerald fennel seeds naturally sweet for mouth fresheners and curries.'],
      ['Spices', 'Wayanad Dry Ginger Powder (Sonth)', 190, 240, '200 g', 'Munnar, Kerala', 'f2', true, 'spice_powder', ['#D7CCC8', '#EFEBE9', '#A1887F', '#FAF8F3', '#EFEBE9'], 'Heirloom fibrous ginger dehydrated slowly to lock in zesty gingerols.'],
      ['Spices', 'Himalayan Wild Bay Leaves', 85, 115, '100 g', 'Pampore, Kashmir', 'f4', true, 'leafy', ['#33691E', '#689F38', '#558B2F', '#F1F8E9', '#DCEDC8'], 'Fragrant tej patta leaves sun-dried intact for slow-cooked stews and pulaos.'],

      // 6. DRY FRUITS (16)
      ['Dry Fruits', 'Kashmiri Mamra Almonds', 640, 790, '250 g', 'Pampore, Kashmir', 'f4', true, 'nuts', ['#6D4C41', '#A1887F', '#5D4037', '#EFEBE9', '#FAEDCD'], 'Rare high-oil heirloom almonds with rich crunch and natural vitamin E.'],
      ['Dry Fruits', 'Goan W180 King Cashews', 490, 595, '250 g', 'Ratnagiri, Maharashtra', 'f1', true, 'nuts', ['#E6CCB2', '#FFF8E1', '#BC6C25', '#FFF8E1', '#FAEDCD'], 'Jumbo whole ivory cashews roasted gently over cashew-shell embers.'],
      ['Dry Fruits', 'Kashmiri Snow-White Walnuts', 540, 680, '250 g', 'Pampore, Kashmir', 'f4', true, 'nuts', ['#8D6E63', '#D7CCC8', '#5D4037', '#EFEBE9', '#D7CCC8'], 'Omega-3 rich hand-cracked akhrot halves with zero bitterness.'],
      ['Dry Fruits', 'Roasted Salted Pistachios', 520, 640, '250 g', 'Pampore, Kashmir', 'f4', false, 'nuts', ['#558B2F', '#AED581', '#D7CCC8', '#F1F8E9', '#EFEBE9'], 'Naturally open emerald kernels lightly dusted with pink rock salt.'],
      ['Dry Fruits', 'Jumbo Medjool Dates', 440, 550, '500 g', 'Junagadh, Gujarat', 'f5', true, 'nuts', ['#3E2723', '#6D4C41', '#4E342E', '#EFEBE9', '#D7CCC8'], 'Caramel-soft, fiber-rich natural sweetener dates with zero added sugar syrup.'],
      ['Dry Fruits', 'Nashik Black Seedless Raisins', 195, 245, '250 g', 'Nashik, Maharashtra', 'f1', true, 'grapes', ['#263238', '#4A148C', '#37474F', '#EDE7F6', '#CFD8DC'], 'Shade-dried iron-rich kali kishmish bursting with honeyed grape flavor.'],
      ['Dry Fruits', 'Golden Long Kishmish', 180, 225, '250 g', 'Nashik, Maharashtra', 'f1', false, 'grapes', ['#E65100', '#FFB300', '#F57F17', '#FFF8E1', '#FFE082'], 'Plump, sweet sun-dried raisins ideal for kheer, baking, and trail mixes.'],
      ['Dry Fruits', 'Sun-Dried Afghani Figs (Anjeer)', 480, 590, '250 g', 'Pampore, Kashmir', 'f4', true, 'nuts', ['#8D6E63', '#D7CCC8', '#A1887F', '#FAF8F3', '#EFEBE9'], 'Chewy, mineral-rich whole dried figs strung naturally on cotton twine.'],
      ['Dry Fruits', 'Ladakh Sun-Dried Apricots', 360, 440, '250 g', 'Pampore, Kashmir', 'f4', true, 'citrus', ['#E65100', '#FF8F00', '#BF360C', '#FFF3E0', '#FFE0B2'], 'Sulfur-free amber Himalayan khubani naturally rich in potassium.'],
      ['Dry Fruits', 'Mithila Jumbo Fox Nuts (Makhana)', 260, 325, '200 g', 'Ludhiana, Punjab', 'f3', true, 'pulse', ['#EFEBE9', '#FFFFFF', '#D7CCC8', '#FAFAFA', '#EFEBE9'], 'Crispy popped lotus seeds low in calories and high in plant magnesium.'],
      ['Dry Fruits', 'Himalayan Pine Nuts (Chilgoza)', 890, 1100, '100 g', 'Pampore, Kashmir', 'f4', true, 'nuts', ['#795548', '#D7CCC8', '#4E342E', '#EFEBE9', '#FAEDCD'], 'Wild-foraged mountain pine kernels prized for delicate buttery flavor.'],
      ['Dry Fruits', 'Whole Dried Cranberries', 320, 395, '250 g', 'Pampore, Kashmir', 'f4', false, 'berry', ['#880E4F', '#D81B60', '#AD1457', '#FCE4EC', '#F8BBD0'], 'Tangy-sweet ruby berries gently infused with natural apple juice.'],
      ['Dry Fruits', 'Wild Dried Blueberries', 450, 560, '200 g', 'Pampore, Kashmir', 'f4', true, 'grapes', ['#1A237E', '#3949AB', '#283593', '#E8EAF6', '#C5CAE9'], 'Antioxidant powerhouse berries dehydrated slowly without artificial dyes.'],
      ['Dry Fruits', 'Blanched Roasted Hazelnuts', 490, 610, '250 g', 'Pampore, Kashmir', 'f4', true, 'nuts', ['#8D6E63', '#D7CCC8', '#5D4037', '#EFEBE9', '#FAEDCD'], 'Fragrant crunchy kernels perfect for homemade spreads and granola.'],
      ['Dry Fruits', 'Halved Raw Pecan Kernels', 560, 690, '200 g', 'Pampore, Kashmir', 'f4', false, 'nuts', ['#6D4C41', '#A1887F', '#4E342E', '#EFEBE9', '#D7CCC8'], 'Buttery, heart-healthy pecan halves packed in nitrogen-flushed pouches.'],
      ['Dry Fruits', 'Selenium-Rich Brazil Nuts', 520, 650, '200 g', 'Idukki, Kerala', 'f2', true, 'nuts', ['#5D4037', '#D7CCC8', '#8D6E63', '#EFEBE9', '#FAEDCD'], 'Large creamy nuts supporting thyroid health with just two nuts a day.'],

      // 7. DAIRY & HONEY (16)
      ['Dairy & Honey', 'A2 Gir Cow Bilona Ghee', 890, 1080, '500 ml', 'Junagadh, Gujarat', 'f5', true, 'honey_jar', ['#F57F17', '#FFCA28', '#1B4332', '#FFFDE7', '#FFF8E1'], 'Hand-churned curd-cultured golden bilona ghee from free-grazing Gir cows.'],
      ['Dairy & Honey', 'Raw Wildflower Forest Honey', 380, 460, '500 g', 'Coorg, Karnataka', 'f2', true, 'honey_jar', ['#E65100', '#FFA000', '#1B4332', '#FFF8E1', '#FFE0B2'], 'Unheated, unfiltered multiflora nectar ethically harvested from Western Ghats hives.'],
      ['Dairy & Honey', 'Kashmir White Acacia Honey', 520, 640, '500 g', 'Pampore, Kashmir', 'f4', true, 'honey_jar', ['#FBC02D', '#FFF59D', '#2E7D32', '#FFFDE7', '#FFF9C4'], 'Crystal-clear, slow-crystallizing mountain honey with delicate floral sweetness.'],
      ['Dairy & Honey', 'Farm Fresh A2 Glass-Bottle Milk', 85, 105, '1 Litre', 'Junagadh, Gujarat', 'f5', true, 'dairy_bottle', ['#FFFFFF', '#E3F2FD', '#1B4332', '#F1F8E9', '#E8F5E9'], 'Chilled raw-chilled A2 milk delivered within 6 hours of morning milking.'],
      ['Dairy & Honey', 'Artisanal Malai Farm Paneer', 145, 180, '250 g', 'Ludhiana, Punjab', 'f3', true, 'dairy_bottle', ['#FFFDE7', '#FFFFFF', '#2E7D32', '#FAF8F3', '#EFEBE9'], 'Cloud-soft cottage cheese coagulated using organic lemon extract, zero preservatives.'],
      ['Dairy & Honey', 'Cultured White Farm Butter', 240, 295, '250 g', 'Ludhiana, Punjab', 'f3', true, 'honey_jar', ['#FFF9C4', '#FFFDE7', '#2E7D32', '#FAF8F3', '#FFF8E1'], 'Freshly churned unsalted makhan whipped from cultured A2 cream.'],
      ['Dairy & Honey', 'Clay-Pot Probiotic Curd (Dahi)', 75, 95, '400 g', 'Junagadh, Gujarat', 'f5', true, 'dairy_bottle', ['#FFFFFF', '#FFF8E1', '#6D4C41', '#FAF8F3', '#EFEBE9'], 'Thick, creamy matka-set yogurt rich in natural live lactobacillus cultures.'],
      ['Dairy & Honey', 'Tulsi Blossom Infused Honey', 420, 510, '500 g', 'Munnar, Kerala', 'f2', true, 'honey_jar', ['#D84315', '#FFB300', '#2E7D32', '#FFF8E1', '#FFE0B2'], 'Soothing raw honey gathered by bees foraging across holy basil fields.'],
      ['Dairy & Honey', 'Wild Jamun Blossom Honey', 440, 540, '500 g', 'Ratnagiri, Maharashtra', 'f1', true, 'honey_jar', ['#4A148C', '#FFB300', '#1B4332', '#F3E5F5', '#FFF8E1'], 'Dark, mineral-rich low-GI honey harvested during peak jamun flowering.'],
      ['Dairy & Honey', 'Raw Cut Honeycomb Block', 490, 595, '250 g', 'Coorg, Karnataka', 'f2', true, 'honey_jar', ['#E65100', '#FFD54F', '#5D4037', '#FFF8E1', '#FFE082'], 'Pure edible beeswax comb filled with untouched golden forest nectar.'],
      ['Dairy & Honey', 'Farm Fresh Thick Malai Cream', 120, 150, '200 g', 'Ludhiana, Punjab', 'f3', false, 'dairy_bottle', ['#FFFDE7', '#FFF8E1', '#2E7D32', '#FAF8F3', '#FFF8E1'], 'Rich, velvety dairy cream skimmed gently from slow-boiled A2 milk.'],
      ['Dairy & Honey', 'Murrah Buffalo Bilona Ghee', 760, 920, '500 ml', 'Ludhiana, Punjab', 'f3', true, 'honey_jar', ['#FBC02D', '#FFF176', '#1B4332', '#FFFDE7', '#F1F8E9'], 'Snow-white granular traditional ghee prized for high smoke point and aroma.'],
      ['Dairy & Honey', 'Saffron Almond Farm Milk', 110, 140, '500 ml', 'Pampore, Kashmir', 'f4', true, 'dairy_bottle', ['#FFF3E0', '#FFE082', '#B71C1C', '#FFF8E1', '#FFECB3'], 'Chilled A2 milk steeped with Pampore kesar, green cardamom, and crushed almonds.'],
      ['Dairy & Honey', 'Artisanal Goat Milk Feta', 295, 360, '200 g', 'Ooty, Tamil Nadu', 'f2', true, 'dairy_bottle', ['#FFFFFF', '#ECEFF1', '#2E7D32', '#F1F8E9', '#E8F5E9'], 'Tangy, crumbly highland goat cheese aged in sea-salt brine.'],
      ['Dairy & Honey', 'Spiced Farm Buttermilk (Chaas)', 55, 70, '500 ml', 'Junagadh, Gujarat', 'f5', true, 'dairy_bottle', ['#F1F8E9', '#FFFFFF', '#2E7D32', '#E8F5E9', '#DCEDC8'], 'Refreshing probiotic churned buttermilk seasoned with roasted jeera and mint.'],
      ['Dairy & Honey', 'Eucalyptus Forest Raw Honey', 395, 480, '500 g', 'Ooty, Tamil Nadu', 'f2', true, 'honey_jar', ['#BF360C', '#FF8F00', '#2E7D32', '#FFF3E0', '#FFE0B2'], 'Bold amber hill honey with soothing herbal notes for morning immunity tonics.'],

      // 8. OILS & SEEDS (16)
      ['Oils & Seeds', 'Kachi Ghani Mustard Oil', 310, 380, '1 Litre', 'Ludhiana, Punjab', 'f3', true, 'oil_bottle', ['#E65100', '#FFB300', '#2E7D32', '#FFF8E1', '#FFE0B2'], 'Wood-pressed single-press black mustard oil preserving natural allyl pungency.'],
      ['Oils & Seeds', 'Cold-Pressed Groundnut Oil', 340, 415, '1 Litre', 'Junagadh, Gujarat', 'f5', true, 'oil_bottle', ['#F57F17', '#FFD54F', '#8D6E63', '#FFFDE7', '#FFF8E1'], 'Unrefined Saurashtra peanut oil extracted below 45°C in traditional ghani.'],
      ['Oils & Seeds', 'Cold-Pressed Virgin Coconut Oil', 390, 480, '500 ml', 'Alleppey, Kerala', 'f2', true, 'oil_bottle', ['#E0F7FA', '#FFFFFF', '#2E7D32', '#E8F5E9', '#F1F8E9'], 'Crystal-clear oil extracted from fresh raw coconut milk within hours of cracking.'],
      ['Oils & Seeds', 'Wood-Pressed Black Sesame Oil', 375, 460, '500 ml', 'Guntur, Andhra Pradesh', 'f6', true, 'oil_bottle', ['#5D4037', '#A1887F', '#3E2723', '#EFEBE9', '#D7CCC8'], 'Aromatic gingelly oil rich in sesamol antioxidants and bone-healthy calcium.'],
      ['Oils & Seeds', 'Himalayan Extra Virgin Olive Oil', 680, 840, '500 ml', 'Pampore, Kashmir', 'f4', true, 'oil_bottle', ['#33691E', '#9CCC65', '#1B5E20', '#F1F8E9', '#DCEDC8'], 'First cold-press fruity olive oil packed with heart-healthy oleic acid.'],
      ['Oils & Seeds', 'Cold-Pressed Sunflower Oil', 295, 360, '1 Litre', 'Latur, Maharashtra', 'f6', true, 'oil_bottle', ['#F9A825', '#FFF176', '#558B2F', '#FFFDE7', '#FFF9C4'], 'Light, neutral unrefined cooking oil naturally rich in vitamin E.'],
      ['Oils & Seeds', 'Organic Black Chia Seeds', 210, 260, '250 g', 'Latur, Maharashtra', 'f6', true, 'pulse', ['#263238', '#546E7A', '#37474F', '#ECEFF1', '#CFD8DC'], 'High-omega-3 super seeds that gel cleanly for smoothies and puddings.'],
      ['Oils & Seeds', 'Roasted Golden Flax Seeds', 145, 185, '250 g', 'Ludhiana, Punjab', 'f3', true, 'pulse', ['#8D6E63', '#D4A373', '#6D4C41', '#FFF8E1', '#FAEDCD'], 'Crunchy alsi seeds rich in lignans and plant-based alpha-linolenic acid.'],
      ['Oils & Seeds', 'Raw Green Pumpkin Seeds', 265, 330, '250 g', 'Pampore, Kashmir', 'f4', true, 'pulse', ['#1B5E20', '#66BB6A', '#2E7D32', '#E8F5E9', '#C8E6C9'], 'Shell-free AAA-grade pepitas loaded with zinc, magnesium, and tryptophan.'],
      ['Oils & Seeds', 'Hulled Sunflower Seeds', 165, 210, '250 g', 'Latur, Maharashtra', 'f6', true, 'pulse', ['#78909C', '#CFD8DC', '#455A64', '#ECEFF1', '#FAFAFA'], 'Nutty, tender kernels ready for salads, breads, and roasted trail mixes.'],
      ['Oils & Seeds', 'Magaj Watermelon Seeds', 240, 300, '250 g', 'Junagadh, Gujarat', 'f5', false, 'pulse', ['#D7CCC8', '#FFF8E1', '#8D6E63', '#FAF8F3', '#EFEBE9'], 'Protein-dense shelled charmagaz seeds ideal for gravies and thandai.'],
      ['Oils & Seeds', 'Himalayan Shelled Hemp Hearts', 460, 570, '200 g', 'Pampore, Kashmir', 'f4', true, 'pulse', ['#8D6E63', '#C5E1A5', '#558B2F', '#F1F8E9', '#EFEBE9'], 'Soft, creamy mountain hemp kernels delivering 10g protein per 30g serving.'],
      ['Oils & Seeds', 'Unpolished Black Sesame Seeds', 155, 195, '250 g', 'Junagadh, Gujarat', 'f5', true, 'pulse', ['#212121', '#424242', '#616161', '#ECEFF1', '#E0E0E0'], 'Mineral-rich whole til seeds for winter laddoos, tahini, and garnishing.'],
      ['Oils & Seeds', 'Cooling Basil (Sabja) Seeds', 135, 170, '200 g', 'Ratnagiri, Maharashtra', 'f1', true, 'pulse', ['#263238', '#455A64', '#2E7D32', '#E8F5E9', '#CFD8DC'], 'Hydrating sweet-basil seeds for summer falooda, nimbu pani, and gut health.'],
      ['Oils & Seeds', 'Cold-Pressed Sweet Almond Oil', 540, 660, '200 ml', 'Pampore, Kashmir', 'f4', true, 'oil_bottle', ['#E6B800', '#FFE082', '#8D6E63', '#FFF8E1', '#FAEDCD'], 'Edible & skin-grade virgin badam roghan pressed from Kashmiri kernels.'],
      ['Oils & Seeds', 'Cold-Pressed Safflower Oil (Kardi)', 355, 430, '1 Litre', 'Latur, Maharashtra', 'f6', true, 'oil_bottle', ['#F57F17', '#FFCA28', '#558B2F', '#FFFDE7', '#FFF8E1'], 'Traditional heart-friendly Maharashtrian cooking oil with clean nutty finish.']
    ];

    const farmerNames = {
      f1: 'Green Valley Orchards (Rajesh Kulkarni)',
      f2: 'Spice Mist Estates (Lakshmi Nair)',
      f3: 'Sutlej Heritage Farms (Harpreet Gill)',
      f4: 'Kashmir Bloom Co-op (Farooq Lone)',
      f5: 'Gir A2 Dairy & Mills (Devendra Patel)',
      f6: 'Deccan Dryland Collective (Meera Deshmukh)'
    };

    return rawCatalog.map((item, idx) => {
      const [category, name, price, originalPrice, unit, origin, farmerId, isOrganic, artType, colors, description] = item;
      return {
        id: `prod-${idx + 1}`,
        name,
        category,
        price,
        originalPrice,
        unit,
        stock: 25 + ((idx * 13) % 75),
        rating: +(4.5 + ((idx * 7) % 5) * 0.1).toFixed(1),
        reviewsCount: 14 + ((idx * 11) % 85),
        origin,
        farmerId,
        farmerName: farmerNames[farmerId] || 'Verified Crop 2Market Farmer',
        isOrganic,
        harvestDate: idx % 3 === 0 ? 'Harvested Today' : idx % 3 === 1 ? 'Harvested Yesterday' : 'Fresh Batch (48h)',
        artType,
        colors,
        description,
        reviews: [
          { user: 'Ananya S.', rating: 5, text: 'Incredibly fresh! You can immediately smell the farm aroma on opening.', date: '2 days ago' },
          { user: 'Vikram P.', rating: 5, text: 'Direct farmer quality beats supermarket stock every single time.', date: '5 days ago' }
        ]
      };
    });
  }

  function createInitialUsers() {
    return [
      {
        id: 'b1',
        role: 'buyer',
        name: 'Ananya Sharma',
        email: 'ananya@buyer.com',
        password: 'buyer123',
        phone: '+91 98201 44510',
        location: 'Mumbai, Maharashtra',
        address: '402 Palm Grove Heights, Bandra West, Mumbai 400050',
        status: 'active'
      },
      {
        id: 'b2',
        role: 'buyer',
        name: 'Vikram Patel',
        email: 'vikram@buyer.com',
        password: 'buyer123',
        phone: '+91 97412 88210',
        location: 'Bengaluru, Karnataka',
        address: '18 Indiranagar 100ft Rd, Bengaluru 560038',
        status: 'active'
      },
      {
        id: 'f1',
        role: 'seller',
        name: 'Rajesh Kulkarni',
        farmName: 'Green Valley Orchards',
        email: 'rajesh@greenvalleyfarm.com',
        password: 'seller123',
        phone: '+91 94221 77601',
        location: 'Ratnagiri, Maharashtra',
        specialty: 'GI-tagged Alphonso Mangoes, Nashik Grapes, Goan Cashews & Strawberries',
        status: 'verified'
      },
      {
        id: 'f2',
        role: 'seller',
        name: 'Lakshmi Nair',
        farmName: 'Spice Mist Estates',
        email: 'lakshmi@spicemist.com',
        password: 'seller123',
        phone: '+91 94471 65120',
        location: 'Idukki, Kerala',
        specialty: 'Single-origin Black Pepper, Green Cardamom, Forest Honey & Virgin Coconut Oil',
        status: 'verified'
      },
      {
        id: 'f3',
        role: 'seller',
        name: 'Harpreet Gill',
        farmName: 'Sutlej Heritage Farms',
        email: 'harpreet@punjabheritage.com',
        password: 'seller123',
        phone: '+91 98140 52019',
        location: 'Ludhiana, Punjab',
        specialty: '2-Year Aged Basmati, Mustard Oil, Winter Greens & Farm Paneer',
        status: 'verified'
      },
      {
        id: 'f4',
        role: 'seller',
        name: 'Farooq Lone',
        farmName: 'Kashmir Bloom Co-op',
        email: 'farooq@kashmirbloom.com',
        password: 'seller123',
        phone: '+91 99065 31480',
        location: 'Pampore, Kashmir',
        specialty: 'Mongra Saffron, Honeycrisp Apples, Mamra Almonds & Acacia Honey',
        status: 'verified'
      },
      {
        id: 'f5',
        role: 'seller',
        name: 'Devendra Patel',
        farmName: 'Gir A2 Dairy & Mills',
        email: 'devendra@girorganic.com',
        password: 'seller123',
        phone: '+91 98250 61904',
        location: 'Junagadh, Gujarat',
        specialty: 'A2 Gir Cow Bilona Ghee, Cold-Pressed Groundnut Oil & Cumin Seeds',
        status: 'verified'
      },
      {
        id: 'f6',
        role: 'seller',
        name: 'Meera Deshmukh',
        farmName: 'Deccan Dryland Collective',
        email: 'meera@deccanpulses.com',
        password: 'seller123',
        phone: '+91 94230 98211',
        location: 'Latur, Maharashtra',
        specialty: 'Unpolished Toor & Moong Dal, Sharbati Wheat, Millets & Cold-Pressed Oils',
        status: 'verified'
      },
      {
        id: 'd1',
        role: 'delivery',
        name: 'Suresh Jadhav',
        email: 'suresh@delivery.com',
        password: 'delivery123',
        phone: '+91 98112 33401',
        location: 'Ratnagiri – Mumbai Corridor',
        vehicle: 'MH-08 ColdVan 402',
        onDuty: true,
        status: 'active'
      },
      {
        id: 'd2',
        role: 'delivery',
        name: 'Karthik Reddy',
        email: 'karthik@delivery.com',
        password: 'delivery123',
        phone: '+91 98450 77812',
        location: 'Idukki – Bengaluru Corridor',
        vehicle: 'KA-01 EV-Fresh 19',
        onDuty: true,
        status: 'active'
      },
      {
        id: 'a1',
        role: 'admin',
        name: 'Arjun Verma',
        email: 'admin@crop2market.com',
        password: 'admin123',
        phone: '+91 90000 11223',
        location: 'New Delhi, Delhi',
        status: 'active'
      }
    ];
  }

  function createInitialOrders() {
    return [
      {
        id: 'C2M-2026-1001',
        buyerId: 'b1',
        buyerName: 'Ananya Sharma',
        buyerPhone: '+91 98201 44510',
        origin: 'Ratnagiri, Maharashtra',
        destination: 'Mumbai, Maharashtra',
        address: '402 Palm Grove Heights, Bandra West, Mumbai 400050',
        deliverySlot: 'express',
        paymentMethod: 'upi',
        stage: 2,
        deliveryFee: 0,
        total: 1210,
        createdAt: '2026-12-04 09:15',
        driverId: 'd1',
        driver: { name: 'Suresh Jadhav', phone: '+91 98112 33401', vehicle: 'MH-08 ColdVan 402' },
        items: [
          { productId: 'prod-1', name: 'Ratnagiri Alphonso Mango', price: 480, qty: 2, unit: '1 Dozen', farmerId: 'f1' },
          { productId: 'prod-5', name: 'Nashik Black Seedless Grapes', price: 150, qty: 1, unit: '500 g', farmerId: 'f1' },
          { productId: 'prod-49', name: 'Unpolished Toor Dal (Arhar)', price: 195, qty: 1, unit: '1 kg', farmerId: 'f6' }
        ]
      },
      {
        id: 'C2M-2026-1002',
        buyerId: 'b2',
        buyerName: 'Vikram Patel',
        buyerPhone: '+91 97412 88210',
        origin: 'Idukki, Kerala',
        destination: 'Bengaluru, Karnataka',
        address: '18 Indiranagar 100ft Rd, Bengaluru 560038',
        deliverySlot: 'express',
        paymentMethod: 'card',
        stage: 3,
        deliveryFee: 0,
        total: 1180,
        createdAt: '2026-12-04 14:40',
        driverId: 'd2',
        driver: { name: 'Karthik Reddy', phone: '+91 98450 77812', vehicle: 'KA-01 EV-Fresh 19' },
        items: [
          { productId: 'prod-65', name: 'Tellicherry Malabar Black Pepper', price: 340, qty: 1, unit: '250 g', farmerId: 'f2' },
          { productId: 'prod-68', name: 'Idukki Bold Green Cardamom (8mm)', price: 460, qty: 1, unit: '100 g', farmerId: 'f2' },
          { productId: 'prod-98', name: 'Raw Wildflower Forest Honey', price: 380, qty: 1, unit: '500 g', farmerId: 'f2' }
        ]
      },
      {
        id: 'C2M-2026-1003',
        buyerId: 'b1',
        buyerName: 'Ananya Sharma',
        buyerPhone: '+91 98201 44510',
        origin: 'Junagadh, Gujarat',
        destination: 'Mumbai, Maharashtra',
        address: '402 Palm Grove Heights, Bandra West, Mumbai 400050',
        deliverySlot: 'standard',
        paymentMethod: 'netbanking',
        stage: 1,
        deliveryFee: 0,
        total: 1230,
        createdAt: '2026-12-05 08:05',
        driverId: null,
        driver: { name: 'Pending Pickup Assignment', phone: 'Assigning nearby driver', vehicle: 'C2M Cold-Chain Fleet' },
        items: [
          { productId: 'prod-97', name: 'A2 Gir Cow Bilona Ghee', price: 890, qty: 1, unit: '500 ml', farmerId: 'f5' },
          { productId: 'prod-114', name: 'Cold-Pressed Groundnut Oil', price: 340, qty: 1, unit: '1 Litre', farmerId: 'f5' }
        ]
      }
    ];
  }

  /* ========================================================================
     STATE MANAGEMENT (PERSISTED IN localStorage)
     ======================================================================== */
  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.products) && parsed.products.length >= 100) {
          if (Array.isArray(parsed.users) && !parsed.users.some((u) => u.role === 'delivery')) {
            const seedDeliveries = createInitialUsers().filter((u) => u.role === 'delivery');
            parsed.users.push(...seedDeliveries);
          }
          if (Array.isArray(parsed.orders)) {
            const o1 = parsed.orders.find((o) => o.id === 'C2M-2026-1001');
            if (o1 && !o1.driverId) o1.driverId = 'd1';
            const o2 = parsed.orders.find((o) => o.id === 'C2M-2026-1002');
            if (o2 && !o2.driverId) o2.driverId = 'd2';
          }
          if (!parsed.wishlistsByUser) {
            parsed.wishlistsByUser = {
              b1: Array.isArray(parsed.wishlist) ? parsed.wishlist : ['prod-1', 'prod-67', 'prod-97'],
              b2: ['prod-5'],
              guest: []
            };
          }
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Could not parse saved state, initializing fresh data:', e);
    }
    return {
      currency: 'INR',
      lang: 'en',
      currentUserId: null,
      users: createInitialUsers(),
      products: createInitialProducts(),
      orders: createInitialOrders(),
      cart: [],
      wishlist: ['prod-1', 'prod-67', 'prod-97'],
      wishlistsByUser: {
        b1: ['prod-1', 'prod-67', 'prod-97'],
        b2: ['prod-5'],
        guest: []
      },
      couponCode: null
    };
  }

  let state = loadState();
  if (!state.lang) state.lang = 'en';

  const I18N = {
    en: {
      topBanner: '🌾 <strong>100% Farm-Direct:</strong> Zero middlemen. Farmers keep up to 88% of every sale.',
      promoBanner: 'Use <code>FRESH10</code> for 10% off',
      brandTag: 'Direct Farm-to-Table',
      searchPlaceholder: 'Search mangoes, basmati, turmeric, farm name...',
      searchBtn: 'Search',
      navMarketplace: 'Marketplace',
      navFarmers: 'Our Farmers',
      navTrack: 'Track Order',
      navCart: 'Cart',
      jaiKisan: 'JAI KISAN',
      jaiKisanSub: '• Saluting India’s Farmers',
      heroEyebrow: 'Harvested Within 24 Hours • Direct From 180+ Verified Farms',
      freshFromFarm: '🌿 Fresh From Farm',
      heroTitle: 'Farm-Fresh Harvests, Direct From Soil to Your Table',
      heroSubtitle: 'Connect directly with verified Indian & global farmers. Shop sun-ripened fruits, crisp daily vegetables, aged grains, unpolished pulses, and single-origin spices with zero middlemen.',
      heroShopNow: 'Shop Now →',
      heroSellCrop: '🌾 Sell Your Crop',
      heroTrackOrder: '📍 Track Order',
      statProducts: 'Farm Products',
      statCategories: 'Fresh Categories',
      statFarmersShare: 'Goes to Farmers',
      statQuality: 'Verified Quality',
      liveDispatch: '● Live Farm Dispatch',
      traceableHarvests: '100% Traceable Harvests',
      pillOrchard: 'Orchard Fresh',
      mosaicFruits: 'Fresh Fruits',
      pillDaily: 'Daily Picked',
      mosaicVeg: 'Vegetables',
      pillHeirloom: 'Heirloom',
      mosaicGrains: 'Grains & Pulses',
      pillDirect: 'Direct Farm-Gate',
      mosaicFarmers: '180+ Verified Farmers • Cold-Chain Delivery',
      farmGateExpress: 'Today’s Farm-Gate Express',
      farmGateRegions: 'Ratnagiri, Kashmir, Munnar & Nashik harvests ready to ship',
      liveMapBtn: 'Live Map →',
      trust1Title: 'Zero Middlemen',
      trust1Desc: 'Direct farm-gate pricing & fair farmer payouts',
      trust2Title: '100% Traceable Origin',
      trust2Desc: 'Every pack lists farm, region & harvest date',
      trust3Title: 'Live GPS Map Tracking',
      trust3Desc: 'Follow your produce from farm to doorstep',
      trust4Title: 'Secure Online Payment',
      trust4Desc: 'UPI, Cards, Net Banking & Wallet supported',
      catKicker: 'Browse By Harvest',
      catTitle: 'Explore 8 Farm-Direct Categories',
      catDesc: '16+ curated products in every category — freshly stocked by verified farms.',
      catalogKicker: 'Fresh Marketplace',
      allCategories: 'All Categories',
      allFarmProducts: 'All Farm Products',
      organicOnly: '🌿 Certified Organic Only',
      addCart: '+ Add Cart',
      buyNow: 'Buy Now',
      soldOut: 'Sold Out',
      organicBadge: '🌿 Organic',
      farmersKicker: 'Direct Partnerships',
      farmersTitle: 'Meet Our Verified Farmers & Growers',
      joinFarmerBtn: 'Join as a Farmer →',
      verifiedFarmer: '✓ Verified Farmer',
      pendingReview: '⏳ Pending Review',
      cropsLabel: 'crops',
      viewFarmBtn: 'View Crops →',
      loginRegister: 'Login / Register',
      logoutBtn: 'Logout',
      originLabel: 'Origin:',
      allRegions: 'All Regions',
      maxPriceLabel: 'Max Price:',
      allLabel: 'All',
      sortByLabel: 'Sort by:',
      resetBtn: 'Reset',
      sortFeatured: 'Featured Harvest',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      sortRatingDesc: 'Highest Rated',
      sortNameAsc: 'Name: A to Z',
      showingPrefix: 'Showing',
      ofLabel: 'of',
      productsWord: 'products',
      noProductsFound: '0 products found',
      cats: {
        Fruits: 'Fruits',
        Vegetables: 'Vegetables',
        Grains: 'Grains',
        Pulses: 'Pulses',
        Spices: 'Spices',
        'Dry Fruits': 'Dry Fruits',
        'Dairy & Honey': 'Dairy & Honey',
        'Oils & Seeds': 'Oils & Seeds'
      },
      catDescs: {
        Fruits: 'Orchard-ripened & tree-fresh',
        Vegetables: 'Daily-picked greens & roots',
        Grains: 'Aged basmati & heritage millets',
        Pulses: 'Unpolished protein-rich dals',
        Spices: 'Single-origin aromatic harvests',
        'Dry Fruits': 'Sun-dried nuts, dates & berries',
        'Dairy & Honey': 'A2 bilona ghee & raw forest honey',
        'Oils & Seeds': 'Wood-pressed oils & super seeds'
      }
    },
    te: {
      topBanner: '🌾 <strong>100% రైతు నుండి నేరుగా:</strong> మధ్యవర్తులు లేరు. ప్రతి అమ్మకంలో రైతులకు 88% వరకు ఆదాయం.',
      promoBanner: '10% తగ్గింపుకు <code>FRESH10</code> వాడండి',
      brandTag: 'నేరుగా పొలం నుండి ఇంటికి',
      searchPlaceholder: 'మామిడి, బాస్మతి, పసుపు, రైతు పేరు వెతకండి...',
      searchBtn: 'వెతకండి',
      navMarketplace: 'మార్కెట్‌ప్లేస్',
      navFarmers: 'మా రైతులు',
      navTrack: 'ఆర్డర్ ట్రాక్',
      navCart: 'కార్ట్',
      jaiKisan: 'జై కిసాన్',
      jaiKisanSub: '• భారత రైతులకు వందనం',
      heroEyebrow: '24 గంటల్లో కోసిన తాజా పంటలు • 180+ ధృవీకరించిన పొలాల నుండి',
      freshFromFarm: '🌿 పొలం నుండి తాజాగా',
      heroTitle: 'పొలం నుండి నేరుగా మీ ఇంటికి తాజా వ్యవసాయ పంటలు',
      heroSubtitle: 'భారతీయ రైతులతో నేరుగా అనుసంధానం అవ్వండి. తాజా పండ్లు, కూరగాయలు, ధాన్యాలు, పప్పులు మరియు సుగంధ ద్రవ్యాలను మధ్యవర్తులు లేకుండా కొనుగోలు చేయండి.',
      heroShopNow: 'ఇప్పుడే కొనండి →',
      heroSellCrop: '🌾 పంట అమ్మండి',
      heroTrackOrder: '📍 ఆర్డర్ ట్రాక్',
      statProducts: 'రైతు ఉత్పత్తులు',
      statCategories: 'తాజా విభాగాలు',
      statFarmersShare: 'రైతులకు వాటా',
      statQuality: 'నాణ్యత హామీ',
      liveDispatch: '● లైవ్ ఫామ్ డిస్పాచ్',
      traceableHarvests: '100% స్వచ్ఛమైన పంటలు',
      pillOrchard: 'తోట తాజా',
      mosaicFruits: 'తాజా పండ్లు',
      pillDaily: 'రోజువారీ కోత',
      mosaicVeg: 'కూరగాయలు',
      pillHeirloom: 'సంప్రదాయ',
      mosaicGrains: 'ధాన్యాలు & పప్పులు',
      pillDirect: 'నేరుగా రైతు నుండి',
      mosaicFarmers: '180+ ధృవీకరించిన రైతులు • కోల్డ్-చైన్ డెలివరీ',
      farmGateExpress: 'నేటి ఫామ్-గేట్ ఎక్స్‌ప్రెస్',
      farmGateRegions: 'రత్నగిరి, కాశ్మీర్, మున్నార్ & నాసిక్ పంటలు సిద్ధంగా ఉన్నాయి',
      liveMapBtn: 'లైవ్ మ్యాప్ →',
      trust1Title: 'మధ్యవర్తులు లేరు',
      trust1Desc: 'రైతులకు న్యాయమైన ధర & నేరుగా చెల్లింపు',
      trust2Title: '100% అసలు మూలం',
      trust2Desc: 'ప్రతి ప్యాక్‌పై పొలం & కోత తేదీ వివరాలు',
      trust3Title: 'లైవ్ GPS మ్యాప్ ట్రాకింగ్',
      trust3Desc: 'పొలం నుండి మీ ఇంటి వరకు డెలివరీని చూడండి',
      trust4Title: 'సురక్షిత ఆన్‌లైన్ చెల్లింపు',
      trust4Desc: 'UPI, కార్డులు, నెట్ బ్యాంకింగ్ & క్యాష్ ఆన్ డెలివరీ',
      catKicker: 'పంటల వారీగా చూడండి',
      catTitle: '8 వ్యవసాయ విభాగాలను అన్వేషించండి',
      catDesc: 'ప్రతి విభాగంలో 16+ నాణ్యమైన రైతు ఉత్పత్తులు.',
      catalogKicker: 'తాజా మార్కెట్',
      allCategories: 'అన్ని విభాగాలు',
      allFarmProducts: 'అన్ని వ్యవసాయ ఉత్పత్తులు',
      organicOnly: '🌿 ఆర్గానిక్ మాత్రమే',
      addCart: '+ కార్ట్‌లో చేర్చు',
      buyNow: 'ఇప్పుడే కొను',
      soldOut: 'స్టాక్ లేదు',
      organicBadge: '🌿 ఆర్గానిక్',
      farmersKicker: 'నేరుగా భాగస్వామ్యం',
      farmersTitle: 'మా ధృవీకరించిన రైతులను కలవండి',
      joinFarmerBtn: 'రైతుగా చేరండి →',
      verifiedFarmer: '✓ ధృవీకరించిన రైతు',
      pendingReview: '⏳ సమీక్షలో ఉంది',
      cropsLabel: 'పంటలు',
      viewFarmBtn: 'పంటలు చూడండి →',
      loginRegister: 'లాగిన్ / రిజిస్టర్',
      logoutBtn: 'లాగ్ అవుట్',
      originLabel: 'ప్రాంతం:',
      allRegions: 'అన్ని ప్రాంతాలు',
      maxPriceLabel: 'గరిష్ట ధర:',
      allLabel: 'అన్నీ',
      sortByLabel: 'క్రమబద్ధీకరించు:',
      resetBtn: 'రీసెట్',
      sortFeatured: 'ప్రత్యేక పంటలు',
      sortPriceAsc: 'ధర: తక్కువ నుండి ఎక్కువ',
      sortPriceDesc: 'ధర: ఎక్కువ నుండి తక్కువ',
      sortRatingDesc: 'అత్యధిక రేటింగ్',
      sortNameAsc: 'పేరు: A నుండి Z',
      showingPrefix: 'చూపిస్తోంది',
      ofLabel: '/',
      productsWord: 'ఉత్పత్తులు',
      noProductsFound: '0 ఉత్పత్తులు దొరికాయి',
      cats: {
        Fruits: 'పండ్లు',
        Vegetables: 'కూరగాయలు',
        Grains: 'ధాన్యాలు',
        Pulses: 'పప్పులు',
        Spices: 'సుగంధ ద్రవ్యాలు',
        'Dry Fruits': 'డ్రై ఫ్రూట్స్',
        'Dairy & Honey': 'పాలు & తేనె',
        'Oils & Seeds': 'నూనెలు & విత్తనాలు'
      },
      catDescs: {
        Fruits: 'తోటలో పండిన తాజా పండ్లు',
        Vegetables: 'ప్రతిరోజూ కోసిన ఆకుకూరలు & కూరగాయలు',
        Grains: 'పాత బాస్మతి & సంప్రదాయ చిరుధాన్యాలు',
        Pulses: 'పాలిష్ చేయని ప్రోటీన్ పప్పులు',
        Spices: 'అసలైన సుగంధ ద్రవ్యాల పంటలు',
        'Dry Fruits': 'ఎండలో ఎండబెట్టిన బాదం, జీడిపప్పు & ఖర్జూరాలు',
        'Dairy & Honey': 'A2 బిలోనా నెయ్యి & స్వచ్ఛమైన అటవీ తేనె',
        'Oils & Seeds': 'గానుగ నూనెలు & ఆరోగ్య విత్తనాలు'
      }
    },
    hi: {
      topBanner: '🌾 <strong>100% सीधे किसान से:</strong> कोई बिचौलिया नहीं। हर बिक्री का 88% तक सीधे किसानों को।',
      promoBanner: '10% छूट के लिए <code>FRESH10</code> उपयोग करें',
      brandTag: 'खेत से सीधे घर तक',
      searchPlaceholder: 'आम, बासमती, हल्दी या किसान का नाम खोजें...',
      searchBtn: 'खोजें',
      navMarketplace: 'मार्केटप्लेस',
      navFarmers: 'हमारे किसान',
      navTrack: 'ऑर्डर ट्रैक',
      navCart: 'कार्ट',
      jaiKisan: 'जय किसान',
      jaiKisanSub: '• भारत के किसानों को सलाम',
      heroEyebrow: '24 घंटे में कटी ताज़ा फसल • 180+ सत्यापित खेतों से सीधे',
      freshFromFarm: '🌿 खेत से सीधे ताज़ा',
      heroTitle: 'खेत से सीधे आपकी रसोई तक ताज़ा और शुद्ध फसलें',
      heroSubtitle: 'सत्यापित भारतीय किसानों से सीधे जुड़ें। बिना किसी बिचौलिए के ताज़े फल, हरी सब्जियाँ, अनाज, बिना पॉलिश दालें और शुद्ध मसाले खरीदें।',
      heroShopNow: 'अभी खरीदें →',
      heroSellCrop: '🌾 फसल बेचें',
      heroTrackOrder: '📍 ऑर्डर ट्रैक',
      statProducts: 'कृषि उत्पाद',
      statCategories: 'ताज़ा श्रेणियाँ',
      statFarmersShare: 'किसानों की हिस्सेदारी',
      statQuality: 'प्रमाणित गुणवत्ता',
      liveDispatch: '● लाइव फार्म डिस्पैच',
      traceableHarvests: '100% शुद्ध और ताज़ा फसल',
      pillOrchard: 'बागान ताज़ा',
      mosaicFruits: 'ताज़े फल',
      pillDaily: 'दैनिक तुड़ाई',
      mosaicVeg: 'सब्जियाँ',
      pillHeirloom: 'देशी अनाज',
      mosaicGrains: 'अनाज और दालें',
      pillDirect: 'सीधे खेत से',
      mosaicFarmers: '180+ सत्यापित किसान • कोल्ड-चेन डिलीवरी',
      farmGateExpress: 'आज की फार्म-गेट एक्सप्रेस',
      farmGateRegions: 'रत्नागिरी, कश्मीर, मुन्नार और नासिक की फसलें तैयार',
      liveMapBtn: 'लाइव मैप →',
      trust1Title: 'कोई बिचौलिया नहीं',
      trust1Desc: 'किसानों को उचित मूल्य और सीधा भुगतान',
      trust2Title: '100% ट्रेस करने योग्य',
      trust2Desc: 'हर पैक पर खेत, क्षेत्र और कटाई की तारीख',
      trust3Title: 'लाइव GPS मैप ट्रैकिंग',
      trust3Desc: 'खेत से घर तक अपने ऑर्डर को लाइव देखें',
      trust4Title: 'सुरक्षित ऑनलाइन भुगतान',
      trust4Desc: 'UPI, कार्ड, नेट बैंकिंग और COD उपलब्ध',
      catKicker: 'फसल के अनुसार चुनें',
      catTitle: '8 कृषि श्रेणियाँ देखें',
      catDesc: 'हर श्रेणी में 16+ चुनिंदा ताज़ा किसान उत्पाद।',
      catalogKicker: 'ताज़ा बाज़ार',
      allCategories: 'सभी श्रेणियाँ',
      allFarmProducts: 'सभी कृषि उत्पाद',
      organicOnly: '🌿 केवल ऑर्गेनिक',
      addCart: '+ कार्ट में डालें',
      buyNow: 'अभी खरीदें',
      soldOut: 'स्टॉक समाप्त',
      organicBadge: '🌿 ऑर्गेनिक',
      farmersKicker: 'सीधी साझेदारी',
      farmersTitle: 'हमारे सत्यापित किसानों से मिलें',
      joinFarmerBtn: 'किसान के रूप में जुड़ें →',
      verifiedFarmer: '✓ सत्यापित किसान',
      pendingReview: '⏳ समीक्षाधीन',
      cropsLabel: 'फसलें',
      viewFarmBtn: 'फसलें देखें →',
      loginRegister: 'लॉगिन / रजिस्टर',
      logoutBtn: 'लॉगआउट',
      originLabel: 'क्षेत्र:',
      allRegions: 'सभी क्षेत्र',
      maxPriceLabel: 'अधिकतम मूल्य:',
      allLabel: 'सभी',
      sortByLabel: 'क्रमबद्ध करें:',
      resetBtn: 'रीसेट',
      sortFeatured: 'विशेष फसलें',
      sortPriceAsc: 'कीमत: कम से ज्यादा',
      sortPriceDesc: 'कीमत: ज्यादा से कम',
      sortRatingDesc: 'सर्वोच्च रेटिंग',
      sortNameAsc: 'नाम: A से Z',
      showingPrefix: 'दिखा रहा है',
      ofLabel: '/',
      productsWord: 'उत्पाद',
      noProductsFound: '0 उत्पाद मिले',
      cats: {
        Fruits: 'फल',
        Vegetables: 'सब्जियाँ',
        Grains: 'अनाज',
        Pulses: 'दालें',
        Spices: 'मसाले',
        'Dry Fruits': 'सूखे मेवे',
        'Dairy & Honey': 'डेयरी और शहद',
        'Oils & Seeds': 'तेल और बीज'
      },
      catDescs: {
        Fruits: 'बागानों में पके ताज़े और मीठे फल',
        Vegetables: 'प्रतिदिन तोड़ी गई हरी और ताज़ा सब्जियाँ',
        Grains: 'पुरानी बासमती और देशी मोटे अनाज',
        Pulses: 'बिना पॉलिश की प्रोटीन युक्त दालें',
        Spices: 'शुद्ध और सुगंधित देशी मसाले',
        'Dry Fruits': 'धूप में सूखे मेवे, खजूर और बेरीज़',
        'Dairy & Honey': 'A2 बिलोना घी और शुद्ध जंगल का शहद',
        'Oils & Seeds': 'लकड़ी की घाणी का तेल और सुपर सीड्स'
      }
    },
    ta: {
      topBanner: '🌾 <strong>100% விவசாயிகளிடமிருந்து நேரடியாக:</strong> இடைத்தரகர்கள் இல்லை. விவசாயிகளுக்கு 88% வரை வருமானம்.',
      promoBanner: '10% தள்ளுபடிக்கு <code>FRESH10</code> பயன்படுத்தவும்',
      brandTag: 'வயலில் இருந்து நேரடியாக வீட்டிற்கு',
      searchPlaceholder: 'மாம்பழம், பாஸ்மதி, மஞ்சள், விவசாயி பெயர் தேடுங்கள்...',
      searchBtn: 'தேடு',
      navMarketplace: 'சந்தை',
      navFarmers: 'நம் விவசாயிகள்',
      navTrack: 'ஆர்டர் டிராக்',
      navCart: 'கூடை',
      jaiKisan: 'ஜெய் கிசான்',
      heroTitle: 'வயலில் இருந்து நேரடியாக உங்கள் சமையலறைக்கு புதிய விளைபொருட்கள்',
      heroSubtitle: 'சரிபார்க்கப்பட்ட இந்திய விவசாயிகளுடன் நேரடியாக இணையுங்கள். புதிய பழங்கள், காய்கறிகள், தானியங்கள், பருப்பு வகைகள் மற்றும் மசாலாப் பொருட்களை இடைத்தரகர் இன்றி வாங்குங்கள்.',
      heroShopNow: 'இப்போதே வாங்க →',
      heroSellCrop: '🌾 பயிரை விற்கவும்',
      heroTrackOrder: '📍 ஆர்டர் டிராக்',
      statProducts: 'விவசாயப் பொருட்கள்',
      statCategories: 'புதிய வகைகள்',
      statFarmersShare: 'விவசாயிகள் பங்கு',
      statQuality: 'உறுதியான தரம்',
      trust1Title: 'இடைத்தரகர்கள் இல்லை',
      trust1Desc: 'நேரடி பண்ணை விலை & நியாயமான வருமானம்',
      trust2Title: '100% அசல் தரம்',
      trust2Desc: 'ஒவ்வொரு பொட்டலத்திலும் பண்ணை & அறுவடை தேதி',
      trust3Title: 'நேரடி GPS மேப் டிராக்கிங்',
      trust3Desc: 'பண்ணை முதல் வீடு வரை நேரடியாகப் பாருங்கள்',
      trust4Title: 'பாதுகாப்பான ஆன்லைன் கட்டணம்',
      trust4Desc: 'UPI, கார்டுகள், நெட் பேங்கிங் & COD வசதி',
      catKicker: 'அறுவடை வாரியாக',
      catTitle: '8 விவசாய வகைகளைப் பாருங்கள்',
      catDesc: 'ஒவ்வொரு வகையிலும் 16+ தரமான விவசாயப் பொருட்கள்.',
      catalogKicker: 'புதிய சந்தை',
      allCategories: 'அனைத்து வகைகள்',
      allFarmProducts: 'அனைத்து விவசாயப் பொருட்கள்',
      organicOnly: '🌿 இயற்கை வேளாண்மை மட்டும்',
      addCart: '+ கூடையில் சேர்',
      buyNow: 'இப்போதே வாங்கு',
      soldOut: 'கையிருப்பு இல்லை',
      organicBadge: '🌿 இயற்கை',
      farmersKicker: 'நேரடி கூட்டாண்மை',
      farmersTitle: 'எங்கள் சரிபார்க்கப்பட்ட விவசாயிகளை சந்தியுங்கள்',
      joinFarmerBtn: 'விவசாயியாக இணைய →',
      viewFarmBtn: 'பயிர்களைப் பார் →',
      loginRegister: 'உள்நுழை / பதிவு செய்',
      logoutBtn: 'வெளியேறு',
      originLabel: 'பகுதி:',
      allRegions: 'அனைத்து பகுதிகள்',
      maxPriceLabel: 'அதிகபட்ச விலை:',
      allLabel: 'அனைத்தும்',
      sortByLabel: 'வரிசைப்படுத்து:',
      resetBtn: 'மீட்டமை',
      sortFeatured: 'சிறப்பு அறுவடை',
      sortPriceAsc: 'விலை: குறைவு முதல் அதிகம்',
      sortPriceDesc: 'விலை: அதிகம் முதல் குறைவு',
      sortRatingDesc: 'சிறந்த மதிப்பீடு',
      sortNameAsc: 'பெயர்: A முதல் Z',
      showingPrefix: 'காண்பிக்கிறது',
      ofLabel: '/',
      productsWord: 'பொருட்கள்',
      noProductsFound: '0 பொருட்கள் கிடைத்தன',
      cats: {
        Fruits: 'பழங்கள்',
        Vegetables: 'காய்கறிகள்',
        Grains: 'தானியங்கள்',
        Pulses: 'பருப்பு வகைகள்',
        Spices: 'மசாலாக்கள்',
        'Dry Fruits': 'உலர் பழங்கள்',
        'Dairy & Honey': 'பால் & தேன்',
        'Oils & Seeds': 'எண்ணெய் & விதைகள்'
      },
      catDescs: {
        Fruits: 'தோட்டத்தில் பழுத்த புதிய பழங்கள்',
        Vegetables: 'தினமும் பறித்த புதிய காய்கறிகள்',
        Grains: 'பழமையான பாஸ்மதி & சிறுதானியங்கள்',
        Pulses: 'சத்து நிறைந்த பருப்பு வகைகள்',
        Spices: 'மணமிகுந்த பாரம்பரிய மசாலாக்கள்',
        'Dry Fruits': 'வெயிலில் உலர்த்திய முந்திரி, பாதாம் & பேரீச்சை',
        'Dairy & Honey': 'A2 பசு நெய் & சுத்தமான காட்டுத் தேன்',
        'Oils & Seeds': 'மரச்செக்கு எண்ணெய் & சத்து விதைகள்'
      }
    },
    kn: {
      topBanner: '🌾 <strong>100% ರೈತರಿಂದ ನೇರವಾಗಿ:</strong> ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲ. ಪ್ರತಿ ಮಾರಾಟದ 88% ರೈತರಿಗೆ ಸಿಗುತ್ತದೆ.',
      promoBanner: '10% ರಿಯಾಯಿತಿಗೆ <code>FRESH10</code> ಬಳಸಿ',
      brandTag: 'ಹೊಲದಿಂದ ನೇರವಾಗಿ ಮನೆಗೆ',
      searchPlaceholder: 'ಮಾವು, ಬಾಸ್ಮತಿ, ಅರಿಶಿನ, ರೈತರ ಹೆಸರು ಹುಡುಕಿ...',
      searchBtn: 'ಹುಡುಕಿ',
      navMarketplace: 'ಮಾರುಕಟ್ಟೆ',
      navFarmers: 'ನಮ್ಮ ರೈತರು',
      navTrack: 'ಆರ್ಡರ್ ಟ್ರ್ಯಾಕ್',
      navCart: 'ಕಾರ್ಟ್',
      jaiKisan: 'ಜೈ ಕಿಸಾನ್',
      heroTitle: 'ಹೊಲದಿಂದ ನೇರವಾಗಿ ನಿಮ್ಮ ಅಡುಗೆಮನೆಗೆ ತಾಜಾ ಕೃಷಿ ಉತ್ಪನ್ನಗಳು',
      heroSubtitle: 'ಪ್ರಮಾಣೀಕೃತ ಭಾರತೀಯ ರೈತರೊಂದಿಗೆ ನೇರವಾಗಿ ಸಂಪರ್ಕ ಸಾಧಿಸಿ. ತಾಜಾ ಹಣ್ಣುಗಳು, ತರಕಾರಿಗಳು, ಧಾನ್ಯಗಳು, ಬೇಳೆಕಾಳುಗಳು ಮತ್ತು ಮಸಾಲೆಗಳನ್ನು ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲದೆ ಖರೀದಿಸಿ.',
      heroShopNow: 'ಈಗಲೇ ಖರೀದಿಸಿ →',
      heroSellCrop: '🌾 ಬೆಳೆ ಮಾರಾಟ ಮಾಡಿ',
      heroTrackOrder: '📍 ಆರ್ಡರ್ ಟ್ರ್ಯಾಕ್',
      statProducts: 'ಕೃಷಿ ಉತ್ಪನ್ನಗಳು',
      statCategories: 'ತಾಜಾ ವಿಭಾಗಗಳು',
      statFarmersShare: 'ರೈತರ ಪಾಲು',
      statQuality: 'ಪ್ರಮಾಣೀಕೃತ ಗುಣಮಟ್ಟ',
      trust1Title: 'ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲ',
      trust1Desc: 'ನೇರ ತೋಟದ ಬೆಲೆ ಮತ್ತು ನ್ಯಾಯಯುತ ಪಾವತಿ',
      trust2Title: '100% ಪತ್ತೆಹಚ್ಚಬಹುದಾದ ಮೂಲ',
      trust2Desc: 'ಪ್ರತಿ ಪ್ಯಾಕ್‌ನಲ್ಲಿ ತೋಟ ಮತ್ತು ಕೊಯ್ಲು ದಿನಾಂಕ',
      trust3Title: 'ಲೈವ್ GPS ನಕ್ಷೆ ಟ್ರ್ಯಾಕಿಂಗ್',
      trust3Desc: 'ತೋಟದಿಂದ ಮನೆಯವರೆಗೆ ಡೆಲಿವರಿ ನೋಡಿ',
      trust4Title: 'ಸುರಕ್ಷಿತ ಆನ್‌ಲೈನ್ ಪಾವತಿ',
      trust4Desc: 'UPI, ಕಾರ್ಡ್‌ಗಳು, ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು COD',
      catKicker: 'ಬೆಳೆ ಆಧಾರಿತ',
      catTitle: '8 ಕೃಷಿ ವಿಭಾಗಗಳನ್ನು ನೋಡಿ',
      catDesc: 'ಪ್ರತಿ ವಿಭಾಗದಲ್ಲಿ 16+ ತಾಜಾ ರೈತ ಉತ್ಪನ್ನಗಳು.',
      catalogKicker: 'ತಾಜಾ ಮಾರುಕಟ್ಟೆ',
      allCategories: 'ಎಲ್ಲಾ ವಿಭಾಗಗಳು',
      allFarmProducts: 'ಎಲ್ಲಾ ಕೃಷಿ ಉತ್ಪನ್ನಗಳು',
      organicOnly: '🌿 ಸಾವಯವ ಮಾತ್ರ',
      addCart: '+ ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ',
      buyNow: 'ಈಗಲೇ ಖರೀದಿಸಿ',
      soldOut: 'ಸ್ಟಾಕ್ ಇಲ್ಲ',
      organicBadge: '🌿 ಸಾವಯವ',
      farmersKicker: 'ನೇರ ಪಾಲುದಾರಿಕೆ',
      farmersTitle: 'ನಮ್ಮ ಪ್ರಮಾಣೀಕೃತ ರೈತರನ್ನು ಭೇಟಿ ಮಾಡಿ',
      joinFarmerBtn: 'ರೈತರಾಗಿ ಸೇರಿ →',
      viewFarmBtn: 'ಬೆಳೆಗಳನ್ನು ನೋಡಿ →',
      loginRegister: 'ಲಾಗಿನ್ / ನೋಂದಣಿ',
      logoutBtn: 'ಲಾಗ್ ಔಟ್',
      originLabel: 'ಪ್ರದೇಶ:',
      allRegions: 'ಎಲ್ಲಾ ಪ್ರದೇಶಗಳು',
      maxPriceLabel: 'ಗರಿಷ್ಠ ಬೆಲೆ:',
      allLabel: 'ಎಲ್ಲಾ',
      sortByLabel: 'ವಿಂಗಡಿಸಿ:',
      resetBtn: 'ರೀಸೆಟ್',
      sortFeatured: 'ವಿಶೇಷ ಬೆಳೆಗಳು',
      sortPriceAsc: 'ಬೆಲೆ: ಕಡಿಮೆ ಇಂದ ಹೆಚ್ಚು',
      sortPriceDesc: 'ಬೆಲೆ: ಹೆಚ್ಚು ಇಂದ ಕಡಿಮೆ',
      sortRatingDesc: 'ಅತ್ಯಧಿಕ ರೇಟಿಂಗ್',
      sortNameAsc: 'ಹೆಸರು: A ಇಂದ Z',
      showingPrefix: 'ತೋರಿಸುತ್ತಿದೆ',
      ofLabel: '/',
      productsWord: 'ಉತ್ಪನ್ನಗಳು',
      noProductsFound: '0 ಉತ್ಪನ್ನಗಳು ಕಂಡುಬಂದಿವೆ',
      cats: {
        Fruits: 'ಹಣ್ಣುಗಳು',
        Vegetables: 'ತರಕಾರಿಗಳು',
        Grains: 'ಧಾನ್ಯಗಳು',
        Pulses: 'ಬೇಳೆಕಾಳುಗಳು',
        Spices: 'ಮಸಾಲೆಗಳು',
        'Dry Fruits': 'ಒಣ ಹಣ್ಣುಗಳು',
        'Dairy & Honey': 'ಹಾಲು & ಜೇನು',
        'Oils & Seeds': 'ಎಣ್ಣೆ & ಬೀಜಗಳು'
      },
      catDescs: {
        Fruits: 'ತೋಟದಲ್ಲಿ ಹಣ್ಣಾದ ತಾಜಾ ಹಣ್ಣುಗಳು',
        Vegetables: 'ಪ್ರತಿದಿನ ಕೊಯ್ದ ಹಸಿರು ತರಕಾರಿಗಳು',
        Grains: 'ಹಳೆಯ ಬಾಸ್ಮತಿ & ಸಿರಿಧಾನ್ಯಗಳು',
        Pulses: 'ಪಾಲಿಶ್ ಮಾಡದ ಪ್ರೋಟೀನ್ ಬೇಳೆಗಳು',
        Spices: 'ಶುದ್ಧ ಸುವಾಸನೆಯ ಮಸಾಲೆಗಳು',
        'Dry Fruits': 'ಬಿಸಿಲಿನಲ್ಲಿ ಒಣಗಿಸಿದ ಬಾದಾಮಿ & ಗೋಡಂಬಿ',
        'Dairy & Honey': 'A2 ತುಪ್ಪ & ಶುದ್ಧ ಕಾಡು ಜೇನುತುಪ್ಪ',
        'Oils & Seeds': 'ಗಾಣದ ಎಣ್ಣೆ & ಪೋಷಕ ಬೀಜಗಳು'
      }
    },
    ml: {
      topBanner: '🌾 <strong>100% കർഷകരിൽ നിന്ന് നേരിട്ട്:</strong> ഇടനിലക്കാരില്ല. ഓരോ വിൽപ്പനയിലും 88% കർഷകർക്ക്.',
      promoBanner: '10% കിഴിവിനായി <code>FRESH10</code> ഉപയോഗിക്കുക',
      brandTag: 'കൃഷിയിടത്തിൽ നിന്ന് നേരിട്ട് വീട്ടിലേക്ക്',
      searchPlaceholder: 'മാമ്പഴം, ബസുമതി, മഞ്ഞൾ, കർഷകന്റെ പേര് തിരയുക...',
      searchBtn: 'തിരയുക',
      navMarketplace: 'മാർക്കറ്റ്പ്ലേസ്',
      navFarmers: 'ഞങ്ങളുടെ കർഷകർ',
      navTrack: 'ഓർഡർ ട്രാക്ക്',
      navCart: 'കാർട്ട്',
      jaiKisan: 'ജയ് കിസാൻ',
      heroTitle: 'കൃഷിയിടത്തിൽ നിന്ന് നേരിട്ട് നിങ്ങളുടെ അടുക്കളയിലേക്ക് ശുദ്ധമായ വിളകൾ',
      heroSubtitle: 'സാക്ഷ്യപ്പെടുത്തിയ ഇന്ത്യൻ കർഷകരുമായി നേരിട്ട് ബന്ധപ്പെടുക. പുതിയ പഴങ്ങൾ, പച്ചക്കറികൾ, ധാന്യങ്ങൾ, പയറുവർഗ്ഗങ്ങൾ, സുഗന്ധവ്യഞ്ജനങ്ങൾ എന്നിവ ഇടനിലക്കാരില്ലാതെ വാങ്ങൂ.',
      heroShopNow: 'ഇപ്പോൾ വാങ്ങൂ →',
      heroSellCrop: '🌾 വിള വിൽക്കുക',
      heroTrackOrder: '📍 ഓർഡർ ട്രാക്ക്',
      statProducts: 'കാർഷിക ഉൽപ്പന്നങ്ങൾ',
      statCategories: 'പുതിയ വിഭാഗങ്ങൾ',
      statFarmersShare: 'കർഷകർക്കുള്ള പങ്ക്',
      statQuality: 'ഗുണനിലവാര ഉറപ്പ്',
      trust1Title: 'ഇടനിലക്കാരില്ല',
      trust1Desc: 'നേരിട്ടുള്ള ഫാം വിലയും ന്യായമായ വരുമാനവും',
      trust2Title: '100% സുതാര്യമായ ഉറവിടം',
      trust2Desc: 'എല്ലാ പായ്ക്കിലും കൃഷിയിടവും വിളവെടുപ്പ് തീയതിയും',
      trust3Title: 'ലൈവ് GPS മാപ്പ് ട്രാക്കിംഗ്',
      trust3Desc: 'കൃഷിയിടം മുതൽ വീട് വരെ തത്സമയം കാണാം',
      trust4Title: 'സുരക്ഷിത ഓൺലൈൻ പേയ്‌മെന്റ്',
      trust4Desc: 'UPI, കാർഡുകൾ, നെറ്റ് ബാങ്കിംഗ് & COD',
      catKicker: 'വിളകൾ അനുസരിച്ച്',
      catTitle: '8 കാർഷിക വിഭാഗങ്ങൾ കാണുക',
      catDesc: 'ഓരോ വിഭാഗത്തിലും 16+ പുതിയ കർഷക ഉൽപ്പന്നങ്ങൾ.',
      catalogKicker: 'ഫ്രഷ് മാർക്കറ്റ്',
      allCategories: 'എല്ലാ വിഭാഗങ്ങളും',
      allFarmProducts: 'എല്ലാ കാർഷിക ഉൽപ്പന്നങ്ങളും',
      organicOnly: '🌿 ഓർഗാനിക് മാത്രം',
      addCart: '+ കാർട്ടിലേക്ക് ചേർക്കുക',
      buyNow: 'ഇപ്പോൾ വാങ്ങൂ',
      soldOut: 'സ്റ്റോക്കില്ല',
      organicBadge: '🌿 ഓർഗാനിക്',
      farmersKicker: 'നേരിട്ടുള്ള പങ്കാളിത്തം',
      farmersTitle: 'ഞങ്ങളുടെ സാക്ഷ്യപ്പെടുത്തിയ കർഷകരെ പരിചയപ്പെടൂ',
      joinFarmerBtn: 'കർഷകനായി ചേരുക →',
      viewFarmBtn: 'വിളകൾ കാണുക →',
      loginRegister: 'ലോഗിൻ / രജിസ്റ്റർ',
      logoutBtn: 'ലോഗൗട്ട്',
      originLabel: 'പ്രദേശം:',
      allRegions: 'എല്ലാ പ്രദേശങ്ങളും',
      maxPriceLabel: 'പരമാവധി വില:',
      allLabel: 'എല്ലാം',
      sortByLabel: 'ക്രമീകരിക്കുക:',
      resetBtn: 'റീസെറ്റ്',
      sortFeatured: 'പ്രത്യേക വിളകൾ',
      sortPriceAsc: 'വില: കുറഞ്ഞത് മുതൽ കൂടിയത്',
      sortPriceDesc: 'വില: കൂടിയത് മുതൽ കുറഞ്ഞത്',
      sortRatingDesc: 'മികച്ച റേറ്റിംഗ്',
      sortNameAsc: 'പേര്: A മുതൽ Z',
      showingPrefix: 'കാണിക്കുന്നത്',
      ofLabel: '/',
      productsWord: 'ഉൽപ്പന്നങ്ങൾ',
      noProductsFound: '0 ഉൽപ്പന്നങ്ങൾ കണ്ടെത്തി',
      cats: {
        Fruits: 'പഴങ്ങൾ',
        Vegetables: 'പച്ചക്കറികൾ',
        Grains: 'ധാന്യങ്ങൾ',
        Pulses: 'പയറുവർഗ്ഗങ്ങൾ',
        Spices: 'സുഗന്ധവ്യഞ്ജനങ്ങൾ',
        'Dry Fruits': 'ഡ്രൈ ഫ്രൂട്ട്സ്',
        'Dairy & Honey': 'പാൽ & തേൻ',
        'Oils & Seeds': 'എണ്ണകൾ & വിത്തുകൾ'
      },
      catDescs: {
        Fruits: 'തോട്ടത്തിൽ പഴുത്ത ശുദ്ധമായ പഴങ്ങൾ',
        Vegetables: 'ദിവസവും ശേഖരിച്ച പച്ചക്കറികൾ',
        Grains: 'പഴകിയ ബസുമതി & ചെറുധാന്യങ്ങൾ',
        Pulses: 'പോളിഷ് ചെയ്യാത്ത പ്രോട്ടീൻ പയറുകൾ',
        Spices: 'തനതായ സുഗന്ധവ്യഞ്ജനങ്ങൾ',
        'Dry Fruits': 'ഉണക്കിയ അണ്ടിപ്പരിപ്പും ബദാമും',
        'Dairy & Honey': 'ശുദ്ധമായ നെയ്യും വനതേനും',
        'Oils & Seeds': 'മരച്ചക്ക് എണ്ണകളും വിത്തുകളും'
      }
    },
    mr: {
      topBanner: '🌾 <strong>100% थेट शेतकऱ्याकडून:</strong> मध्यस्थ नाही. प्रत्येक विक्रीतील 88% थेट शेतकऱ्यांना.',
      promoBanner: '10% सवलतीसाठी <code>FRESH10</code> वापरा',
      brandTag: 'शेतापासून थेट घरापर्यंत',
      searchPlaceholder: 'आंबा, बासमती, हळद, शेतकऱ्याचे नाव शोधा...',
      searchBtn: 'शोधा',
      navMarketplace: 'मार्केटप्लेस',
      navFarmers: 'आमचे शेतकरी',
      navTrack: 'ऑर्डर ट्रॅक',
      navCart: 'कार्ट',
      jaiKisan: 'जय किसान',
      heroTitle: 'शेतापासून थेट तुमच्या स्वयंपाकघरापर्यंत ताजी व शुद्ध पिके',
      heroSubtitle: 'सत्यापित भारतीय शेतकऱ्यांशी थेट जोडा. कोणत्याही मध्यस्थाशिवाय ताजी फळे, भाजीपाला, धान्ये, कडधान्ये आणि अस्सल मसाले खरेदी करा.',
      heroShopNow: 'आता खरेदी करा →',
      heroSellCrop: '🌾 पीक विका',
      heroTrackOrder: '📍 ऑर्डर ट्रॅक',
      statProducts: 'कृषी उत्पादने',
      statCategories: 'ताज्या श्रेणी',
      statFarmersShare: 'शेतकरी वाटा',
      statQuality: 'प्रमाणित गुणवत्ता',
      trust1Title: 'मध्यस्थ नाही',
      trust1Desc: 'थेट शेतभाव आणि योग्य मोबदला',
      trust2Title: '100% मूळ माहिती',
      trust2Desc: 'प्रत्येक पॅकवर शेत, गाव व काढणीची तारीख',
      trust3Title: 'लाइव्ह GPS मॅप ट्रॅकिंग',
      trust3Desc: 'शेतापासून घरापर्यंत प्रवास लाइव्ह पहा',
      trust4Title: 'सुरक्षित ऑनलाइन पेमेंट',
      trust4Desc: 'UPI, कार्ड्स, नेट बँकिंग व COD उपलब्ध',
      catKicker: 'पिकानुसार निवडा',
      catTitle: '8 कृषी श्रेणी पहा',
      catDesc: 'प्रत्येक श्रेणीत 16+ निवडक ताजी शेतमाल उत्पादने.',
      catalogKicker: 'ताजा बाजार',
      allCategories: 'सर्व श्रेणी',
      allFarmProducts: 'सर्व कृषी उत्पादने',
      organicOnly: '🌿 फक्त सेंद्रिय',
      addCart: '+ कार्टमध्ये जोडा',
      buyNow: 'आता विकत घ्या',
      soldOut: 'स्टॉक संपला',
      organicBadge: '🌿 सेंद्रिय',
      farmersKicker: 'थेट भागीदारी',
      farmersTitle: 'आमच्या सत्यापित शेतकऱ्यांना भेटा',
      joinFarmerBtn: 'शेतकरी म्हणून सामील व्हा →',
      viewFarmBtn: 'पिके पहा →',
      loginRegister: 'लॉगिन / नोंदणी',
      logoutBtn: 'लॉगआउट',
      originLabel: 'प्रदेश:',
      allRegions: 'सर्व प्रदेश',
      maxPriceLabel: 'कमाल किंमत:',
      allLabel: 'सर्व',
      sortByLabel: 'क्रमवारी:',
      resetBtn: 'रीसेट',
      sortFeatured: 'विशेष पिके',
      sortPriceAsc: 'किंमत: कमी ते जास्त',
      sortPriceDesc: 'किंमत: जास्त ते कमी',
      sortRatingDesc: 'सर्वोच्च रेटिंग',
      sortNameAsc: 'नाव: A ते Z',
      showingPrefix: 'दाखवत आहे',
      ofLabel: '/',
      productsWord: 'उत्पादने',
      noProductsFound: '0 उत्पादने सापडली',
      cats: {
        Fruits: 'फळे',
        Vegetables: 'भाज्या',
        Grains: 'धान्ये',
        Pulses: 'डाळी व कडधान्ये',
        Spices: 'मसाले',
        'Dry Fruits': 'सुकामेवा',
        'Dairy & Honey': 'दुग्धजन्य व मध',
        'Oils & Seeds': 'तेल व बिया'
      },
      catDescs: {
        Fruits: 'बागेत पिकलेली ताजी रसाळ फळे',
        Vegetables: 'दररोज तोडलेल्या ताज्या भाज्या',
        Grains: 'जुना बासमती आणि पौष्टिक भरडधान्ये',
        Pulses: 'पॉलिश न केलेल्या प्रथिनयुक्त डाळी',
        Spices: 'शुद्ध सुगंधी देशी मसाले',
        'Dry Fruits': 'उन्हात सुकवलेले बदाम, काजू व खजूर',
        'Dairy & Honey': 'A2 बिलोना तूप व शुद्ध वनमध',
        'Oils & Seeds': 'लाकडी घाण्याचे तेल व बिया'
      }
    },
    gu: {
      topBanner: '🌾 <strong>100% સીધા ખેડૂત પાસેથી:</strong> કોઈ વચેટિયા નહીં. દરેક વેચાણનો 88% હિસ્સો ખેડૂતોને.',
      promoBanner: '10% ડિસ્કાઉન્ટ માટે <code>FRESH10</code> વાપરો',
      brandTag: 'ખેતરથી સીધા ઘર સુધી',
      searchPlaceholder: 'કેરી, બાસમતી, હળદર, ખેડૂતનું નામ શોધો...',
      searchBtn: 'શોધો',
      navMarketplace: 'માર્કેટપ્લેસ',
      navFarmers: 'અમારા ખેડૂતો',
      navTrack: 'ઓર્ડર ટ્રેક',
      navCart: 'કાર્ટ',
      jaiKisan: 'જય કિસાન',
      heroTitle: 'ખેતરથી સીધા તમારા રસોડા સુધી તાજો અને શુદ્ધ પાક',
      heroSubtitle: 'પ્રમાણિત ભારતીય ખેડૂતો સાથે સીધા જોડાઓ. કોઈપણ વચેટિયા વિના તાજા ફળો, શાકભાજી, અનાજ, કઠોળ અને શુદ્ધ મસાલા ખરીદો.',
      heroShopNow: 'અત્યારે ખરીદો →',
      heroSellCrop: '🌾 પાક વેચો',
      heroTrackOrder: '📍 ઓર્ડર ટ્રેક',
      statProducts: 'ખેતી ઉત્પાદનો',
      statCategories: 'તાજી શ્રેણીઓ',
      statFarmersShare: 'ખેડૂતોનો હિસ્સો',
      statQuality: 'પ્રમાણિત ગુણવત્તા',
      trust1Title: 'કોઈ વચેટિયા નહીં',
      trust1Desc: 'સીધો ખેતરનો ભાવ અને યોગ્ય વળતર',
      trust2Title: '100% અસલ ઓળખ',
      trust2Desc: 'દરેક પેક પર ખેતર અને લણણીની તારીખ',
      trust3Title: 'લાઇવ GPS મેપ ટ્રેકિંગ',
      trust3Desc: 'ખેતરથી ઘર સુધી ઓર્ડર લાઇવ જુઓ',
      trust4Title: 'સુરક્ષિત ઓનલાઇન પેમેન્ટ',
      trust4Desc: 'UPI, કાર્ડ, નેટ બેંકિંગ અને COD ઉપલબ્ધ',
      catKicker: 'પાક મુજબ પસંદ કરો',
      catTitle: '8 ખેતી શ્રેણીઓ જુઓ',
      catDesc: 'દરેક શ્રેણીમાં 16+ પસંદગીના તાજા ખેડૂત ઉત્પાદનો.',
      catalogKicker: 'તાજું બજાર',
      allCategories: 'બધી શ્રેણીઓ',
      allFarmProducts: 'બધા ખેતી ઉત્પાદનો',
      organicOnly: '🌿 માત્ર ઓર્ગેનિક',
      addCart: '+ કાર્ટમાં ઉમેરો',
      buyNow: 'અત્યારે ખરીદો',
      soldOut: 'સ્ટોક પૂર્ણ',
      organicBadge: '🌿 ઓર્ગેનિક',
      farmersKicker: 'સીધી ભાગીદારી',
      farmersTitle: 'અમારા પ્રમાણિત ખેડૂતોને મળો',
      joinFarmerBtn: 'ખેડૂત તરીકે જોડાઓ →',
      viewFarmBtn: 'પાક જુઓ →',
      loginRegister: 'લોગિન / રજીસ્ટર',
      logoutBtn: 'લોગઆઉટ',
      originLabel: 'વિસ્તાર:',
      allRegions: 'બધા વિસ્તારો',
      maxPriceLabel: 'મહત્તમ કિંમત:',
      allLabel: 'બધા',
      sortByLabel: 'ક્રમમાં ગોઠવો:',
      resetBtn: 'રીસેટ',
      sortFeatured: 'ખાસ પાક',
      sortPriceAsc: 'કિંમત: ઓછી થી વધુ',
      sortPriceDesc: 'કિંમત: વધુ થી ઓછી',
      sortRatingDesc: 'શ્રેષ્ઠ રેટિંગ',
      sortNameAsc: 'નામ: A થી Z',
      showingPrefix: 'બતાવી રહ્યું છે',
      ofLabel: '/',
      productsWord: 'ઉત્પાદનો',
      noProductsFound: '0 ઉત્પાદનો મળ્યા',
      cats: {
        Fruits: 'ફળો',
        Vegetables: 'શાકભાજી',
        Grains: 'અનાજ',
        Pulses: 'કઠોળ અને દાળ',
        Spices: 'મસાલા',
        'Dry Fruits': 'સૂકો મેવો',
        'Dairy & Honey': 'ડેરી અને મધ',
        'Oils & Seeds': 'તેલ અને બીજ'
      },
      catDescs: {
        Fruits: 'બગીચામાં પાકેલા તાજા ફળો',
        Vegetables: 'રોજ તોડેલા તાજા શાકભાજી',
        Grains: 'જૂના બાસમતી અને દેશી બાજરી-જુવાર',
        Pulses: 'પોલિશ વગરની પ્રોટીનયુક્ત દાળ',
        Spices: 'શુદ્ધ સુગંધિત દેશી મસાલા',
        'Dry Fruits': 'તડકામાં સૂકવેલા બદામ, કાજુ અને ખજૂર',
        'Dairy & Honey': 'A2 બિલોના ઘી અને શુદ્ધ જંગલી મધ',
        'Oils & Seeds': 'ઘાણીનું શુદ્ધ તેલ અને બીજ'
      }
    },
    pa: {
      topBanner: '🌾 <strong>100% ਸਿੱਧਾ ਕਿਸਾਨ ਤੋਂ:</strong> ਕੋਈ ਵਿਚੋਲਾ ਨਹੀਂ। ਹਰ ਵਿਕਰੀ ਦਾ 88% ਸਿੱਧਾ ਕਿਸਾਨਾਂ ਨੂੰ।',
      promoBanner: '10% ਛੋਟ ਲਈ <code>FRESH10</code> ਵਰਤੋ',
      brandTag: 'ਖੇਤ ਤੋਂ ਸਿੱਧਾ ਘਰ ਤੱਕ',
      searchPlaceholder: 'ਅੰਬ, ਬਾਸਮਤੀ, ਹਲਦੀ, ਕਿਸਾਨ ਦਾ ਨਾਮ ਲੱਭੋ...',
      searchBtn: 'ਖੋਜੋ',
      navMarketplace: 'ਮਾਰਕੀਟਪਲੇਸ',
      navFarmers: 'ਸਾਡੇ ਕਿਸਾਨ',
      navTrack: 'ਆਰਡਰ ਟ੍ਰੈਕ',
      navCart: 'ਕਾਰਟ',
      jaiKisan: 'ਜੈ ਕਿਸਾਨ',
      heroTitle: 'ਖੇਤ ਤੋਂ ਸਿੱਧਾ ਤੁਹਾਡੀ ਰਸੋਈ ਤੱਕ ਤਾਜ਼ੀਆਂ ਤੇ ਸ਼ੁੱਧ ਫ਼ਸਲਾਂ',
      heroSubtitle: 'ਪ੍ਰਮਾਣਿਤ ਭਾਰਤੀ ਕਿਸਾਨਾਂ ਨਾਲ ਸਿੱਧਾ ਜੁੜੋ। ਬਿਨਾਂ ਕਿਸੇ ਵਿਚੋਲੇ ਦੇ ਤਾਜ਼ੇ ਫਲ, ਸਬਜ਼ੀਆਂ, ਅਨਾਜ, ਦਾਲਾਂ ਅਤੇ ਸ਼ੁੱਧ ਮਸਾਲੇ ਖਰੀਦੋ।',
      heroShopNow: 'ਹੁਣੇ ਖਰੀਦੋ →',
      heroSellCrop: '🌾 ਫ਼ਸਲ ਵੇਚੋ',
      heroTrackOrder: '📍 ਆਰਡਰ ਟ੍ਰੈਕ',
      statProducts: 'ਖੇਤੀ ਉਤਪਾਦ',
      statCategories: 'ਤਾਜ਼ਾ ਸ਼੍ਰੇਣੀਆਂ',
      statFarmersShare: 'ਕਿਸਾਨਾਂ ਦਾ ਹਿੱਸਾ',
      statQuality: 'ਪ੍ਰਮਾਣਿਤ ਗੁਣਵੱਤਾ',
      trust1Title: 'ਕੋਈ ਵਿਚੋਲਾ ਨਹੀਂ',
      trust1Desc: 'ਸਿੱਧੀ ਖੇਤ ਕੀਮਤ ਅਤੇ ਉਚਿਤ ਮੁਨਾਫ਼ਾ',
      trust2Title: '100% ਅਸਲ ਪਛਾਣ',
      trust2Desc: 'ਹਰ ਪੈਕ ਤੇ ਖੇਤ ਅਤੇ ਵਾਢੀ ਦੀ ਤਾਰੀਖ਼',
      trust3Title: 'ਲਾਈਵ GPS ਨਕਸ਼ਾ ਟ੍ਰੈਕਿੰਗ',
      trust3Desc: 'ਖੇਤ ਤੋਂ ਘਰ ਤੱਕ ਡਿਲੀਵਰੀ ਲਾਈਵ ਦੇਖੋ',
      trust4Title: 'ਸੁਰੱਖਿਅਤ ਆਨਲਾਈਨ ਭੁਗਤਾਨ',
      trust4Desc: 'UPI, ਕਾਰਡ, ਨੈੱਟ ਬੈਂਕਿੰਗ ਅਤੇ COD',
      catKicker: 'ਫ਼ਸਲ ਅਨੁਸਾਰ ਚੁਣੋ',
      catTitle: '8 ਖੇਤੀ ਸ਼੍ਰੇਣੀਆਂ ਦੇਖੋ',
      catDesc: 'ਹਰ ਸ਼੍ਰੇਣੀ ਵਿੱਚ 16+ ਚੋਣਵੇਂ ਤਾਜ਼ਾ ਕਿਸਾਨ ਉਤਪਾਦ।',
      catalogKicker: 'ਤਾਜ਼ਾ ਬਾਜ਼ਾਰ',
      allCategories: 'ਸਾਰੀਆਂ ਸ਼੍ਰੇਣੀਆਂ',
      allFarmProducts: 'ਸਾਰੇ ਖੇਤੀ ਉਤਪਾਦ',
      organicOnly: '🌿 ਕੇਵਲ ਆਰਗੈਨਿਕ',
      addCart: '+ ਕਾਰਟ ਵਿੱਚ ਪਾਓ',
      buyNow: 'ਹੁਣੇ ਖਰੀਦੋ',
      soldOut: 'ਸਟਾਕ ਖ਼ਤਮ',
      organicBadge: '🌿 ਆਰਗੈਨਿਕ',
      farmersKicker: 'ਸਿੱਧੀ ਭਾਈਵਾਲੀ',
      farmersTitle: 'ਸਾਡੇ ਪ੍ਰਮਾਣਿਤ ਕਿਸਾਨਾਂ ਨੂੰ ਮਿਲੋ',
      joinFarmerBtn: 'ਕਿਸਾਨ ਵਜੋਂ ਜੁੜੋ →',
      viewFarmBtn: 'ਫ਼ਸਲਾਂ ਦੇਖੋ →',
      loginRegister: 'ਲੌਗਇਨ / ਰਜਿਸਟਰ',
      logoutBtn: 'ਲੌਗਆਊਟ',
      originLabel: 'ਖੇਤਰ:',
      allRegions: 'ਸਾਰੇ ਖੇਤਰ',
      maxPriceLabel: 'ਵੱਧ ਤੋਂ ਵੱਧ ਕੀਮਤ:',
      allLabel: 'ਸਾਰੇ',
      sortByLabel: 'ਕ੍ਰਮਬੱਧ ਕਰੋ:',
      resetBtn: 'ਰੀਸੈੱਟ',
      sortFeatured: 'ਖ਼ਾਸ ਫ਼ਸਲਾਂ',
      sortPriceAsc: 'ਕੀਮਤ: ਘੱਟ ਤੋਂ ਵੱਧ',
      sortPriceDesc: 'ਕੀਮਤ: ਵੱਧ ਤੋਂ ਘੱਟ',
      sortRatingDesc: 'ਸਭ ਤੋਂ ਉੱਚੀ ਰੇਟਿੰਗ',
      sortNameAsc: 'ਨਾਮ: A ਤੋਂ Z',
      showingPrefix: 'ਦਿਖਾ ਰਿਹਾ ਹੈ',
      ofLabel: '/',
      productsWord: 'ਉਤਪਾਦ',
      noProductsFound: '0 ਉਤਪਾਦ ਮਿਲੇ',
      cats: {
        Fruits: 'ਫਲ',
        Vegetables: 'ਸਬਜ਼ੀਆਂ',
        Grains: 'ਅਨਾਜ',
        Pulses: 'ਦਾਲਾਂ',
        Spices: 'ਮਸਾਲੇ',
        'Dry Fruits': 'ਸੁੱਕੇ ਮੇਵੇ',
        'Dairy & Honey': 'ਡੇਅਰੀ ਅਤੇ ਸ਼ਹਿਦ',
        'Oils & Seeds': 'ਤੇਲ ਅਤੇ ਬੀਜ'
      },
      catDescs: {
        Fruits: 'ਬਾਗ਼ ਵਿੱਚ ਪੱਕੇ ਤਾਜ਼ੇ ਅਤੇ ਮਿੱਠੇ ਫਲ',
        Vegetables: 'ਰੋਜ਼ਾਨਾ ਤੋੜੀਆਂ ਤਾਜ਼ੀਆਂ ਸਬਜ਼ੀਆਂ',
        Grains: 'ਪੁਰਾਣੀ ਬਾਸਮਤੀ ਅਤੇ ਦੇਸੀ ਬਾਜਰਾ-ਮੱਕੀ',
        Pulses: 'ਬਿਨਾਂ ਪਾਲਿਸ਼ ਪ੍ਰੋਟੀਨ ਵਾਲੀਆਂ ਦਾਲਾਂ',
        Spices: 'ਸ਼ੁੱਧ ਅਤੇ ਖੁਸ਼ਬੂਦਾਰ ਦੇਸੀ ਮਸਾਲੇ',
        'Dry Fruits': 'ਧੁੱਪ ਵਿੱਚ ਸੁਕਾਏ ਬਦਾਮ, ਕਾਜੂ ਤੇ ਖਜੂਰ',
        'Dairy & Honey': 'A2 ਬਿਲੋਨਾ ਘਿਓ ਅਤੇ ਸ਼ੁੱਧ ਜੰਗਲੀ ਸ਼ਹਿਦ',
        'Oils & Seeds': 'ਕੋਲਹੂ ਦਾ ਸ਼ੁੱਧ ਤੇਲ ਅਤੇ ਸਿਹਤਮੰਦ ਬੀਜ'
      }
    }
  };

  function t(key) {
    const langPack = I18N[state.lang] || I18N.en;
    return langPack[key] !== undefined ? langPack[key] : (I18N.en[key] ?? key);
  }

  function catName(catId) {
    const langPack = I18N[state.lang] || I18N.en;
    return langPack.cats?.[catId] || catId;
  }

  const VERTICAL_HERO_TEXT = {
    en: {
      fff: [
        { cls: 'jk-f-white', chars: ['F', 'R', 'E', 'S', 'H'] },
        { cls: 'jk-f-green', chars: ['F', 'R', 'O', 'M'] },
        { cls: 'jk-f-gold', chars: ['F', 'A', 'R', 'M'] }
      ],
      jk: [
        { cls: 'jk-saffron', chars: ['J', 'A', 'I'] },
        { cls: 'jk-white', chars: ['K', 'I', 'S'] },
        { cls: 'jk-green', chars: ['H', 'A', 'N'] }
      ]
    },
    te: {
      fff: [
        { cls: 'jk-f-white', chars: ['పొ', 'ల', 'O'] },
        { cls: 'jk-f-green', chars: ['ను', 'O', 'డి'] },
        { cls: 'jk-f-gold', chars: ['తా', 'జా', 'గా'] }
      ],
      jk: [
        { cls: 'jk-saffron', chars: ['జై'] },
        { cls: 'jk-white', chars: ['కి'] },
        { cls: 'jk-green', chars: ['సా', 'న్'] }
      ]
    },
    hi: {
      fff: [
        { cls: 'jk-f-white', chars: ['खे', 'त'] },
        { cls: 'jk-f-green', chars: ['से'] },
        { cls: 'jk-f-gold', chars: ['ता', 'ज़ा'] }
      ],
      jk: [
        { cls: 'jk-saffron', chars: ['ज', 'य'] },
        { cls: 'jk-white', chars: ['कि'] },
        { cls: 'jk-green', chars: ['सा', 'न'] }
      ]
    },
    ta: {
      fff: [
        { cls: 'jk-f-white', chars: ['வ', 'ய', 'ல்'] },
        { cls: 'jk-f-green', chars: ['பு', 'தி', 'ய'] },
        { cls: 'jk-f-gold', chars: ['ப', 'யி', 'ர்'] }
      ],
      jk: [
        { cls: 'jk-saffron', chars: ['ஜெ', 'ய்'] },
        { cls: 'jk-white', chars: ['கி'] },
        { cls: 'jk-green', chars: ['சா', 'ன்'] }
      ]
    },
    kn: {
      fff: [
        { cls: 'jk-f-white', chars: ['ಹೊ', 'ಲ'] },
        { cls: 'jk-f-green', chars: ['ದಿಂ', 'ದ'] },
        { cls: 'jk-f-gold', chars: ['ತಾ', 'ಜಾ'] }
      ],
      jk: [
        { cls: 'jk-saffron', chars: ['ಜೈ'] },
        { cls: 'jk-white', chars: ['ಕಿ'] },
        { cls: 'jk-green', chars: ['ಸಾ', 'ನ್'] }
      ]
    },
    ml: {
      fff: [
        { cls: 'jk-f-white', chars: ['വ', 'യ', 'ൽ'] },
        { cls: 'jk-f-green', chars: ['പു', 'തി', 'യ'] },
        { cls: 'jk-f-gold', chars: ['വി', 'ള'] }
      ],
      jk: [
        { cls: 'jk-saffron', chars: ['ജ', 'യ്'] },
        { cls: 'jk-white', chars: ['കി'] },
        { cls: 'jk-green', chars: ['സാ', 'ൻ'] }
      ]
    },
    mr: {
      fff: [
        { cls: 'jk-f-white', chars: ['शे', 'त'] },
        { cls: 'jk-f-green', chars: ['ता', 'जे'] },
        { cls: 'jk-f-gold', chars: ['पी', 'क'] }
      ],
      jk: [
        { cls: 'jk-saffron', chars: ['ज', 'य'] },
        { cls: 'jk-white', chars: ['कि'] },
        { cls: 'jk-green', chars: ['सा', 'न'] }
      ]
    },
    gu: {
      fff: [
        { cls: 'jk-f-white', chars: ['ખે', 'ત'] },
        { cls: 'jk-f-green', chars: ['થી'] },
        { cls: 'jk-f-gold', chars: ['તા', 'જું'] }
      ],
      jk: [
        { cls: 'jk-saffron', chars: ['જ', 'ય'] },
        { cls: 'jk-white', chars: ['કિ'] },
        { cls: 'jk-green', chars: ['સા', 'ન'] }
      ]
    },
    pa: {
      fff: [
        { cls: 'jk-f-white', chars: ['ਖੇ', 'ਤ'] },
        { cls: 'jk-f-green', chars: ['ਤੋਂ'] },
        { cls: 'jk-f-gold', chars: ['ਤਾ', 'ਜ਼ਾ'] }
      ],
      jk: [
        { cls: 'jk-saffron', chars: ['ਜੈ'] },
        { cls: 'jk-white', chars: ['ਕਿ'] },
        { cls: 'jk-green', chars: ['ਸਾ', 'ਨ'] }
      ]
    }
  };

  function renderVerticalHeroText() {
    const langPack = VERTICAL_HERO_TEXT[state.lang] || VERTICAL_HERO_TEXT.en;

    const jkVert = $('heroJkVertical');
    if (jkVert) {
      let idx = 0;
      jkVert.innerHTML = langPack.jk
        .map((word, wIdx) => {
          const letters = word.chars
            .map((ch) => `<span class="jk-l ${word.cls}" style="--i:${idx++}">${escapeHtml(ch)}</span>`)
            .join('');
          return wIdx === 0 ? `${letters}<span class="jk-v-gap" aria-hidden="true"></span>` : letters;
        })
        .join('');
    }
  }

  function catDesc(catId) {
    const langPack = I18N[state.lang] || I18N.en;
    return langPack.catDescs?.[catId] || '';
  }
  function applyLanguage() {
    document.documentElement.lang = state.lang || 'en';
    const sel = $('langSelect');
    if (sel) sel.value = state.lang || 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = t(el.dataset.i18n);
      if (val) el.innerHTML = val;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const val = t(el.dataset.i18nPlaceholder);
      if (val) el.placeholder = val;
    });
    renderVerticalHeroText();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Storage quota warning:', e);
    }
  }

  // Ephemeral UI state
  const ui = {
    activeView: 'storefront',
    category: 'All',
    search: '',
    organicOnly: false,
    origin: 'all',
    maxPrice: 3000,
    sortBy: 'featured',
    page: 1,
    authMode: 'login',
    authRole: 'buyer',
    checkoutItems: null, // null = cart checkout; array = express Buy Now
    trackingOrderId: 'C2M-2026-1001',
    mapMode: 'india',
    mapRenderer: 'leaflet', // 'leaflet' (live interactive map) | 'vector' (offline SVG fallback)
    liveGpsEnabled: true,
    liveProgressOffset: 0,
    mapZoom: 1
  };
  let leafletMapInstance = null;
  let leafletRouteLayer = null;
  let liveTrackingTimer = null;

  /* ========================================================================
     HELPERS & FORMATTING
     ======================================================================== */
  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeXml(str) {
    return escapeHtml(str);
  }

  function formatMoney(inrAmount) {
    const val = Number(inrAmount) || 0;
    if (state.currency === 'USD') {
      return '$' + (val / INR_PER_USD).toFixed(2);
    }
    return '₹' + Math.round(val).toLocaleString('en-IN');
  }

  function getCurrentUser() {
    try {
      if (typeof sessionStorage !== 'undefined') {
        const tabUser = sessionStorage.getItem(TAB_USER_KEY);
        if (!tabUser || tabUser === '__guest__') return null;
        return state.users.find((u) => u.id === tabUser) || null;
      }
    } catch (e) {
      /* ignore sessionStorage access restrictions */
    }
    if (!state.currentUserId) return null;
    return state.users.find((u) => u.id === state.currentUserId) || null;
  }

  function setCurrentUserId(userId) {
    state.currentUserId = userId || null;
    try {
      if (typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem(TAB_USER_KEY, userId || '__guest__');
      }
    } catch (e) {
      /* ignore sessionStorage access restrictions */
    }
  }

  function getWishlist() {
    const user = getCurrentUser();
    const key = user ? user.id : 'guest';
    if (!state.wishlistsByUser) state.wishlistsByUser = {};
    if (!Array.isArray(state.wishlistsByUser[key])) {
      state.wishlistsByUser[key] = [];
    }
    return state.wishlistsByUser[key];
  }

  function getOrderDeliveryPayout(order) {
    if (!order) return 0;
    const fee = Number(order.deliveryFee) || 0;
    const commission = Math.round((Number(order.total) || 0) * 0.05);
    return fee + commission;
  }

  function getSellerName(farmerId, fallbackName) {
    const seller = state.users.find((u) => u.id === farmerId);
    if (seller) {
      return seller.farmName ? `${seller.name} (${seller.farmName})` : seller.name;
    }
    const matchingProd = state.products.find((p) => p.farmerId === farmerId);
    if (matchingProd && matchingProd.farmerName) return matchingProd.farmerName;
    return fallbackName || 'Verified Farmer';
  }

  function getProductPurchaseStats(productId) {
    const buyerDetails = new Map();
    let unitsSold = 0;
    let ordersCount = 0;
    state.orders.forEach((order) => {
      const matchingItems = (order.items || []).filter((i) => i.productId === productId);
      if (matchingItems.length) {
        ordersCount += 1;
        const key = order.buyerId || order.buyerName || order.id;
        const matchedUser = order.buyerId ? state.users.find((u) => u.id === order.buyerId) : null;
        const bName = order.buyerName || (matchedUser ? matchedUser.name : 'Verified Buyer');
        const qtyAdded = matchingItems.reduce((sum, i) => sum + (Number(i.qty) || 0), 0);
        unitsSold += qtyAdded;
        if (!buyerDetails.has(key)) {
          buyerDetails.set(key, { name: bName, qty: qtyAdded });
        } else {
          buyerDetails.get(key).qty += qtyAdded;
        }
      }
    });
    const detailsArr = [...buyerDetails.values()];
    return {
      buyersCount: buyerDetails.size,
      unitsSold,
      ordersCount,
      buyerNames: detailsArr.map((b) => b.name),
      buyerSummaries: detailsArr.map((b) => `${b.name} (${b.qty})`)
    };
  }

  function syncAllDashboards(skipSave = false) {
    if (!skipSave) saveState();
    renderCatalog();
    updateNavUI();
    renderFarmersSection();
    renderBuyerDashboard();
    renderSellerDashboard();
    renderDeliveryDashboard();
    renderAdminDashboard();
  }

  function showToast(message) {
    const container = $('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  }

  function openModal(id) {
    $(id).classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    $(id).classList.add('hidden');
    if (id === 'trackingModal') {
      stopLiveTrackingTicker();
    }
    const anyOpen = document.querySelector('.modal-overlay:not(.hidden)');
    if (!anyOpen) document.body.style.overflow = '';
  }

  /* ========================================================================
     NAVIGATION & VIEW SWITCHING
     ======================================================================== */
  function switchView(viewName) {
    ui.activeView = viewName;
    ['storefrontView', 'buyerDashboardView', 'sellerDashboardView', 'deliveryDashboardView', 'adminDashboardView'].forEach((vid) => {
      $(vid).classList.add('hidden');
      $(vid).classList.remove('active');
    });

    const targetMap = {
      storefront: 'storefrontView',
      buyer: 'buyerDashboardView',
      seller: 'sellerDashboardView',
      delivery: 'deliveryDashboardView',
      admin: 'adminDashboardView'
    };

    const targetId = targetMap[viewName] || 'storefrontView';
    $(targetId).classList.remove('hidden');
    $(targetId).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (viewName === 'buyer') renderBuyerDashboard();
    if (viewName === 'seller') renderSellerDashboard();
    if (viewName === 'delivery') renderDeliveryDashboard();
    if (viewName === 'admin') renderAdminDashboard();
    updateNavUI();
  }

  function updateNavUI() {
    const user = getCurrentUser();
    const authArea = $('navAuthArea');
    const mobileAuthBtn = $('mobileAuthBtn');
    const mobileDashBtn = $('mobileDashBtn');

    if (user) {
      const roleEmoji = user.role === 'admin' ? '🛡️' : user.role === 'seller' ? '🌾' : user.role === 'delivery' ? '🚚' : '🛒';
      const roleLabel =
        user.role === 'seller'
          ? 'Farmer'
          : user.role === 'delivery'
          ? 'Delivery'
          : user.role.charAt(0).toUpperCase() + user.role.slice(1);
      authArea.innerHTML = `
        <button type="button" class="user-pill-btn" id="openDashboardNavBtn">
          <span>${roleEmoji}</span>
          <span>${escapeHtml(user.name.split(' ')[0])} (${roleLabel})</span>
        </button>
        <button type="button" class="btn btn-ghost btn-sm" id="navLogoutBtn">${t('logoutBtn')}</button>
      `;
      $('openDashboardNavBtn').addEventListener('click', () => switchView(user.role));
      $('navLogoutBtn').addEventListener('click', logoutUser);

      if ($('mobilePortalBtns')) $('mobilePortalBtns').classList.add('hidden');
      mobileAuthBtn.classList.remove('hidden');
      mobileAuthBtn.textContent = '🚪 Sign Out (' + user.name.split(' ')[0] + ')';
      mobileDashBtn.classList.remove('hidden');
      mobileDashBtn.textContent = `📊 ${roleLabel} Dashboard`;
    } else {
      authArea.innerHTML = `
        <div class="auth-portal-btns">
          <button type="button" class="btn btn-outline btn-sm" id="openAuthBtn" data-open-auth="buyer">🛒 Buyer Login</button>
          <button type="button" class="btn btn-outline btn-sm" data-open-auth="seller">🌾 Seller Login</button>
          <button type="button" class="btn btn-outline btn-sm" data-open-auth="delivery">🚚 Delivery Login</button>
        </div>
      `;
      if ($('mobilePortalBtns')) $('mobilePortalBtns').classList.remove('hidden');
      mobileAuthBtn.classList.add('hidden');
      mobileDashBtn.classList.add('hidden');
    }

    document.querySelectorAll('footer [data-open-auth]').forEach((btn) => {
      if (user) {
        btn.classList.toggle('hidden', btn.dataset.openAuth !== user.role);
      } else {
        btn.classList.remove('hidden');
      }
    });

    const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
    $('cartBadge').textContent = totalItems;
    $('mobileCartBadge').textContent = totalItems;
    $('drawerCartCount').textContent = totalItems;
    if ($('buyerDashCartBadge')) $('buyerDashCartBadge').textContent = totalItems;
    $('currencyLabel').textContent = state.currency === 'INR' ? '₹ INR' : '$ USD';
  }

  /* ========================================================================
     STOREFRONT RENDERING (HERO, CATEGORIES, CATALOG, FARMERS)
     ======================================================================== */
  function renderStorefront() {
    $('heroProductCount').textContent = `${state.products.length}+`;
    renderHeroShowcase();
    renderCategoryVisualCards();
    renderCategoryPills();
    populateOriginFilter();
    renderCatalog();
    renderFarmersSection();
    renderFooterLinks();
  }

  function renderHeroShowcase() {
    // Hero showcase mosaic removed by user request; farm motion background spans hero.
  }

  function renderCategoryVisualCards() {
    $('categoryCardsGrid').innerHTML = CATEGORIES.map((cat) => {
      const count = state.products.filter((p) => p.category === cat.id).length;
      const isActive = ui.category === cat.id ? 'active' : '';
      return `
        <div class="cat-card ${isActive}" data-select-category="${cat.id}">
          <div class="cat-emoji-box" style="background:${cat.tint}">${cat.icon}</div>
          <div>
            <h3>${catName(cat.id)}</h3>
            <span>${count} • ${catDesc(cat.id) || cat.desc}</span>
          </div>
        </div>`;
    }).join('');
  }

  function renderCategoryPills() {
    const allCount = state.products.length;
    const pills = [
      `<button type="button" class="cat-pill ${ui.category === 'All' ? 'active' : ''}" data-select-category="All">🌾 ${t('allCategories')} (${allCount})</button>`
    ];
    CATEGORIES.forEach((cat) => {
      const count = state.products.filter((p) => p.category === cat.id).length;
      pills.push(
        `<button type="button" class="cat-pill ${ui.category === cat.id ? 'active' : ''}" data-select-category="${cat.id}">${cat.icon} ${catName(cat.id)} (${count})</button>`
      );
    });
    $('categoryPills').innerHTML = pills.join('');
  }

  function populateOriginFilter() {
    const origins = [...new Set(state.products.map((p) => p.origin))].sort();
    const select = $('originFilter');
    const prev = select.value;
    select.innerHTML = `<option value="all">${t('allRegions')}</option>` + origins.map((o) => `<option value="${escapeHtml(o)}">${escapeHtml(o)}</option>`).join('');
    if (origins.includes(prev)) select.value = prev;
  }

  function getFilteredProducts() {
    const q = ui.search.trim().toLowerCase();
    let list = state.products.filter((p) => {
      if (ui.category !== 'All' && p.category !== ui.category) return false;
      if (ui.organicOnly && !p.isOrganic) return false;
      if (ui.origin !== 'all' && p.origin !== ui.origin) return false;
      if (p.price > ui.maxPrice) return false;
      if (q) {
        const hay = `${p.name} ${p.category} ${p.description} ${p.origin} ${p.farmerName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    switch (ui.sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'name-asc':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }
    return list;
  }

  function renderCatalog() {
    const filtered = getFilteredProducts();
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / ITEMS_PER_PAGE));
    if (ui.page > totalPages) ui.page = totalPages;

    const startIdx = (ui.page - 1) * ITEMS_PER_PAGE;
    const pageItems = filtered.slice(startIdx, startIdx + ITEMS_PER_PAGE);

    $('catalogHeading').textContent = ui.category === 'All' ? t('allFarmProducts') : `${catName(ui.category)}`;
    $('catalogSummary').textContent = total === 0 ? t('noProductsFound') : `${t('showingPrefix')} ${startIdx + 1}–${Math.min(startIdx + ITEMS_PER_PAGE, total)} ${t('ofLabel')} ${total} ${t('productsWord')}`;
    $('maxPriceValue').textContent = ui.maxPrice >= 3000 ? t('allLabel') : formatMoney(ui.maxPrice);

    const grid = $('productsGrid');
    const empty = $('catalogEmptyState');

    if (total === 0) {
      grid.innerHTML = '';
      empty.classList.remove('hidden');
      $('paginationBar').innerHTML = '';
      return;
    }

    empty.classList.add('hidden');
    grid.innerHTML = pageItems.map(renderProductCardHtml).join('');
    renderPagination(totalPages);
  }

  function renderProductCardHtml(p) {
    const discountPct = p.originalPrice > p.price ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100) : 0;
    const inWish = getWishlist().includes(p.id);
    const outOfStock = p.stock <= 0;
    const purchaseStats = getProductPurchaseStats(p.id);
    const sellerDisplay = getSellerName(p.farmerId, p.farmerName);
    const buyerNamesText =
      purchaseStats.buyerNames.length > 0
        ? `Bought by: <strong>${escapeHtml(purchaseStats.buyerNames.join(', '))}</strong>`
        : 'Bought by: No buyers yet';
    return `
      <article class="product-card">
        <div class="product-media" data-open-product="${p.id}">
          <img data-prod-img="${p.id}" src="${getProductImage(p)}" alt="${escapeHtml(p.name)}" loading="lazy" />
          <div class="product-badges">
            ${p.isOrganic ? `<span class="badge-organic">${t('organicBadge')}</span>` : ''}
            ${discountPct >= 5 ? `<span class="badge-discount">${discountPct}% OFF</span>` : ''}
          </div>
          <button type="button" class="wishlist-fab" data-toggle-wish="${p.id}" title="Save to Wishlist">${inWish ? '❤️' : '🤍'}</button>
        </div>
        <div class="product-body">
          <div class="product-meta-top">
            <span class="product-category-tag">${escapeHtml(catName(p.category))}</span>
            <span class="product-rating">★ ${p.rating} (${p.reviewsCount})</span>
          </div>
          <h3 class="product-title" data-open-product="${p.id}">${escapeHtml(p.name)}</h3>
          <button type="button" class="link-btn product-seller-link" data-open-farmer="${p.farmerId}">👨‍🌾 Seller: <strong>${escapeHtml(sellerDisplay)}</strong></button>
          <div class="product-farmer">📍 ${escapeHtml(p.origin)} • ${escapeHtml(p.harvestDate)}</div>
          <div class="product-buyers-pill ${purchaseStats.buyersCount === 0 ? 'is-zero' : ''}" data-buyers-count="${purchaseStats.buyersCount}">
            🛒 <strong>${purchaseStats.buyersCount}</strong> ${purchaseStats.buyersCount === 1 ? 'person bought' : 'people bought'} • <strong>${purchaseStats.unitsSold}</strong> sold
          </div>
          <div class="product-buyers-names">${buyerNamesText}</div>
          <p class="product-desc">${escapeHtml(p.description)}</p>
          <div class="product-price-row">
            <div>
              <span class="price-current">${formatMoney(p.price)}</span>
              ${p.originalPrice > p.price ? `<span class="price-mrp">${formatMoney(p.originalPrice)}</span>` : ''}
            </div>
            <span class="price-unit">/ ${escapeHtml(p.unit)}</span>
          </div>
          <div class="product-actions">
            <button type="button" class="btn btn-outline btn-sm" data-add-cart="${p.id}" ${outOfStock ? 'disabled' : ''}>
              ${outOfStock ? t('soldOut') : t('addCart')}
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-buy-now="${p.id}" ${outOfStock ? 'disabled' : ''}>
              ${t('buyNow')}
            </button>
          </div>
        </div>
      </article>`;
  }

  function renderPagination(totalPages) {
    if (totalPages <= 1) {
      $('paginationBar').innerHTML = '';
      return;
    }
    const btns = [];
    btns.push(`<button type="button" class="page-btn" data-page="${ui.page - 1}" ${ui.page === 1 ? 'disabled' : ''}>← Prev</button>`);
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || Math.abs(i - ui.page) <= 1) {
        btns.push(`<button type="button" class="page-btn ${i === ui.page ? 'active' : ''}" data-page="${i}">${i}</button>`);
      } else if (Math.abs(i - ui.page) === 2) {
        btns.push(`<span style="padding:0 4px;color:var(--text-muted)">…</span>`);
      }
    }
    btns.push(`<button type="button" class="page-btn" data-page="${ui.page + 1}" ${ui.page === totalPages ? 'disabled' : ''}>Next →</button>`);
    $('paginationBar').innerHTML = btns.join('');
  }

  function renderFarmersSection() {
    const sellers = state.users.filter((u) => u.role === 'seller' && u.status !== 'suspended');
    $('farmersGrid').innerHTML = sellers
      .slice(0, 6)
      .map((s) => {
        const initials = s.name
          .split(' ')
          .map((n) => n[0])
          .join('')
          .slice(0, 2)
          .toUpperCase();
        const itemCount = state.products.filter((p) => p.farmerId === s.id).length;
        return `
        <div class="farmer-card">
          <div class="farmer-card-head">
            <div class="farmer-avatar">${initials}</div>
            <div>
              <h3>${escapeHtml(s.farmName || s.name)}</h3>
              <div class="farmer-loc">👨‍🌾 ${escapeHtml(s.name)} • 📍 ${escapeHtml(s.location)}</div>
            </div>
          </div>
          <p style="margin:0;font-size:0.86rem;color:var(--text-muted)">${escapeHtml(s.specialty || 'Sustainable farm produce')}</p>
          <div style="display:flex;justify-content:flex-end;align-items:center;margin-top:auto;">
            <button type="button" class="btn btn-ghost btn-sm" data-open-farmer="${s.id}">${t('viewFarmBtn')}</button>
          </div>
        </div>`;
      })
      .join('');
  }

  function renderFooterLinks() {
    $('footerCategoryLinks').innerHTML = CATEGORIES.map(
      (c) => `<li><button type="button" class="link-btn" data-footer-cat="${c.id}">${c.icon} ${catName(c.id)}</button></li>`
    ).join('');
  }

  /* ========================================================================
     PRODUCT DETAIL MODAL & FARMER PROFILE MODAL
     ======================================================================== */
  function openProductModal(productId) {
    const p = state.products.find((item) => item.id === productId);
    if (!p) return;
    const purchaseStats = getProductPurchaseStats(p.id);
    const sellerDisplay = getSellerName(p.farmerId, p.farmerName);

    const reviewsHtml = (p.reviews || [])
      .map(
        (r) => `
      <div class="review-card">
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <strong>${escapeHtml(r.user)}</strong>
          <span style="color:var(--amber-600);font-weight:700;">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
        </div>
        <p style="margin:0 0 4px;font-size:0.86rem;">${escapeHtml(r.text)}</p>
        <small style="color:var(--text-light);">${escapeHtml(r.date)}</small>
      </div>`
      )
      .join('');

    $('productModalContent').innerHTML = `
      <div class="detail-grid">
        <div class="detail-img-box">
                  <img data-prod-img="${p.id}" src="${getProductImage(p)}" alt="${escapeHtml(p.name)}" />
        </div>
        <div>
          <span class="section-kicker">${escapeHtml(p.category)}</span>
          <h2 style="font-family:var(--font-serif);margin:2px 0 8px;">${escapeHtml(p.name)}</h2>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
            <strong style="color:var(--amber-600);">★ ${p.rating}</strong>
            <span style="color:var(--text-muted);font-size:0.86rem;">(${p.reviewsCount} verified reviews)</span>
            <span class="badge-organic">${p.stock > 0 ? `In Stock (${p.stock})` : 'Out of Stock'}</span>
            <span class="product-buyers-pill ${purchaseStats.buyersCount === 0 ? 'is-zero' : ''}" style="margin-bottom:0;">
              🛒 <strong>${purchaseStats.buyersCount}</strong> ${purchaseStats.buyersCount === 1 ? 'person bought' : 'people bought'} • <strong>${purchaseStats.unitsSold}</strong> sold
            </span>
          </div>
          <div class="detail-meta-pills">
            <span class="info-chip">📍 ${escapeHtml(p.origin)}</span>
            <span class="info-chip">🌱 ${escapeHtml(p.harvestDate)}</span>
            ${p.isOrganic ? '<span class="info-chip">✓ Certified Organic</span>' : ''}
          </div>
          <p style="color:var(--text-muted);font-size:0.94rem;margin:0 0 14px;">${escapeHtml(p.description)}</p>
          <div class="detail-buyers-box">
            <div><strong>👨‍🌾 Seller:</strong> ${escapeHtml(sellerDisplay)}</div>
            <div style="margin-top:4px;"><strong>🛒 Bought By (${purchaseStats.buyersCount}):</strong> ${
              purchaseStats.buyerSummaries.length ? escapeHtml(purchaseStats.buyerSummaries.join(', ')) : 'No buyers yet — be the first to buy!'
            }</div>
          </div>
          <div style="margin-bottom:14px;">
            <button type="button" class="link-btn" style="color:var(--forest-700);font-weight:700;font-size:0.88rem;" data-open-farmer="${p.farmerId}">
              👨‍🌾 View Seller Profile: ${escapeHtml(sellerDisplay)} →
            </button>
          </div>
          <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:16px;">
            <span style="font-size:1.75rem;font-weight:800;color:var(--forest-900);">${formatMoney(p.price)}</span>
            ${p.originalPrice > p.price ? `<span style="text-decoration:line-through;color:var(--text-light);">${formatMoney(p.originalPrice)}</span>` : ''}
            <span style="color:var(--text-muted);font-weight:600;">per ${escapeHtml(p.unit)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
            <div class="qty-stepper">
              <button type="button" id="modalQtyDec">−</button>
              <span id="modalQtyVal">1</span>
              <button type="button" id="modalQtyInc">+</button>
            </div>
            <button type="button" class="btn btn-outline" id="modalAddCartBtn" ${p.stock <= 0 ? 'disabled' : ''}>Add to Cart</button>
            <button type="button" class="btn btn-primary" id="modalBuyNowBtn" ${p.stock <= 0 ? 'disabled' : ''}>⚡ Buy Now</button>
          </div>
        </div>
      </div>

      <div class="reviews-box">
        <h3 style="margin:0 0 12px;">Customer Reviews</h3>
        ${reviewsHtml || '<p style="color:var(--text-muted);">No reviews yet. Be the first to review!</p>'}
        <form id="addReviewForm" style="margin-top:14px;background:var(--bg-page);padding:14px;border-radius:12px;border:1px solid var(--border);">
          <strong style="display:block;margin-bottom:8px;font-size:0.88rem;">Write a Review</strong>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
            <select id="reviewRating" style="border:1.5px solid var(--border);border-radius:8px;padding:7px 10px;">
              <option value="5">5 ★ — Excellent</option>
              <option value="4">4 ★ — Very Fresh</option>
              <option value="3">3 ★ — Good</option>
              <option value="2">2 ★ — Fair</option>
              <option value="1">1 ★ — Poor</option>
            </select>
            <input type="text" id="reviewText" placeholder="Share how fresh this produce was..." required style="flex:1;min-width:200px;border:1.5px solid var(--border);border-radius:8px;padding:7px 12px;" />
            <button type="submit" class="btn btn-primary btn-sm">Post Review</button>
          </div>
        </form>
      </div>`;

    let qty = 1;
    $('modalQtyDec').addEventListener('click', () => {
      if (qty > 1) {
        qty--;
        $('modalQtyVal').textContent = qty;
      }
    });
    $('modalQtyInc').addEventListener('click', () => {
      if (qty < p.stock) {
        qty++;
        $('modalQtyVal').textContent = qty;
      }
    });
    $('modalAddCartBtn').addEventListener('click', () => {
      addToCart(p.id, qty);
      closeModal('productModal');
    });
    $('modalBuyNowBtn').addEventListener('click', () => {
      closeModal('productModal');
      startBuyNow(p.id, qty);
    });
    $('addReviewForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const user = getCurrentUser();
      const rating = Number($('reviewRating').value);
      const text = $('reviewText').value.trim();
      if (!text) return;
      p.reviews = p.reviews || [];
      p.reviews.unshift({
        user: user ? user.name : 'Verified Customer',
        rating,
        text,
        date: 'Just now'
      });
      p.reviewsCount += 1;
      const avg = p.reviews.reduce((s, r) => s + r.rating, 0) / p.reviews.length;
      p.rating = +Math.min(5, Math.max(4.0, avg)).toFixed(1);
      saveState();
      renderCatalog();
      openProductModal(p.id);
      showToast('Thank you! Your review has been published.');
    });

    openModal('productModal');
  }

  function openFarmerModal(farmerId) {
    const farmer = state.users.find((u) => u.id === farmerId);
    if (!farmer) return;
    const farmProducts = state.products.filter((p) => p.farmerId === farmer.id);
    $('farmerModalContent').innerHTML = `
      <span class="role-pill role-seller">🌾 Verified Farm Partner</span>
      <h2 style="font-family:var(--font-serif);margin:8px 0 4px;">${escapeHtml(farmer.farmName || farmer.name)}</h2>
      <p style="margin:0 0 14px;color:var(--text-muted);">Managed by <strong>${escapeHtml(farmer.name)}</strong> • 📍 ${escapeHtml(farmer.location)}</p>
      <div style="background:var(--bg-mint);padding:14px;border-radius:12px;margin-bottom:16px;">
        <strong>Farm Story &amp; Crops</strong>
        <p style="margin:6px 0 0;font-size:0.9rem;">${escapeHtml(farmer.specialty || 'Direct sustainable farming with soil-first organic practices.')}</p>
      </div>
      <h4 style="margin:0 0 10px;">Harvests Listed (${farmProducts.length})</h4>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;max-height:240px;overflow-y:auto;">
        ${farmProducts
          .slice(0, 8)
          .map(
            (p) => `
          <div class="bento-item" data-open-product-from-farmer="${p.id}">
                    <img data-prod-img="${p.id}" src="${getProductImage(p)}" alt="${escapeHtml(p.name)}" />
            <div>
              <h4>${escapeHtml(p.name)}</h4>
              <span>${formatMoney(p.price)} / ${escapeHtml(p.unit)}</span>
            </div>
          </div>`
          )
          .join('')}
      </div>`;
    openModal('farmerModal');
  }

  /* ========================================================================
     SHOPPING CART, COUPONS & BUY NOW
     ======================================================================== */
  function addToCart(productId, qty = 1) {
    const p = state.products.find((item) => item.id === productId);
    if (!p || p.stock <= 0) {
      showToast('Sorry, this harvest is currently out of stock.');
      return;
    }
    const existing = state.cart.find((c) => c.productId === productId);
    if (existing) {
      if (existing.qty + qty > p.stock) {
        showToast(`Only ${p.stock} units available from ${p.farmerName}.`);
        existing.qty = p.stock;
      } else {
        existing.qty += qty;
      }
    } else {
      state.cart.push({ productId, qty: Math.min(qty, p.stock) });
    }
    saveState();
    updateNavUI();
    renderCartDrawer();
    showToast(`Added ${p.name} to your basket 🛒`);
  }

  function startBuyNow(productId, qty = 1) {
    const p = state.products.find((item) => item.id === productId);
    if (!p || p.stock <= 0) return;
    ui.checkoutItems = [{ productId: p.id, qty: Math.min(qty, p.stock) }];
    openCheckoutModal();
  }

  function openCartDrawer() {
    renderCartDrawer();
    $('cartBackdrop').classList.remove('hidden');
    $('cartDrawer').classList.add('open');
  }

  function closeCartDrawer() {
    $('cartBackdrop').classList.add('hidden');
    $('cartDrawer').classList.remove('open');
  }

  function calculateTotals(itemsList) {
    let subtotal = 0;
    const enriched = [];
    itemsList.forEach((ci) => {
      const p = state.products.find((prod) => prod.id === ci.productId);
      if (p) {
        const lineTotal = p.price * ci.qty;
        subtotal += lineTotal;
        enriched.push({ ...ci, product: p, lineTotal });
      }
    });

    let discount = 0;
    if (state.couponCode === 'FRESH10') discount = Math.round(subtotal * 0.1);
    if (state.couponCode === 'FARM20') discount = Math.round(subtotal * 0.2);

    const afterDiscount = Math.max(0, subtotal - discount);
    const delivery = afterDiscount === 0 || afterDiscount >= 999 ? 0 : 49;
    const grandTotal = afterDiscount + delivery;
    return { enriched, subtotal, discount, delivery, grandTotal };
  }

  function renderCartDrawer() {
    const container = $('cartItemsContainer');
    const footer = $('cartFooter');
    const { enriched, subtotal, discount, delivery, grandTotal } = calculateTotals(state.cart);

    if (enriched.length === 0) {
      container.innerHTML = `
        <div style="text-align:center;padding:48px 16px;color:var(--text-muted);">
          <div style="font-size:2.6rem;margin-bottom:8px;">🧺</div>
          <h4 style="margin:0 0 6px;color:var(--text-main);">Your harvest basket is empty</h4>
          <p style="font-size:0.86rem;">Add fresh fruits, grains, spices, or organic oils directly from farmers.</p>
        </div>`;
      footer.classList.add('hidden');
      return;
    }

    footer.classList.remove('hidden');
    container.innerHTML = enriched
      .map(
        ({ product: p, qty, lineTotal }) => `
      <div class="cart-item">
                <img data-prod-img="${p.id}" src="${getProductImage(p)}" alt="${escapeHtml(p.name)}" />
        <div>
          <h4>${escapeHtml(p.name)}</h4>
          <small>${formatMoney(p.price)} / ${escapeHtml(p.unit)}</small>
          <div class="qty-stepper">
            <button type="button" data-cart-dec="${p.id}">−</button>
            <span>${qty}</span>
            <button type="button" data-cart-inc="${p.id}">+</button>
          </div>
        </div>
        <div style="text-align:right;">
          <strong style="display:block;margin-bottom:6px;">${formatMoney(lineTotal)}</strong>
          <button type="button" class="link-btn" style="color:var(--danger);font-size:0.76rem;" data-cart-rm="${p.id}">Remove</button>
        </div>
      </div>`
      )
      .join('');

    $('cartSubtotal').textContent = formatMoney(subtotal);
    if (discount > 0) {
      $('cartDiscountRow').classList.remove('hidden');
      $('cartDiscountAmount').textContent = '-' + formatMoney(discount);
    } else {
      $('cartDiscountRow').classList.add('hidden');
    }
    $('cartDeliveryFee').textContent = delivery === 0 ? 'FREE' : formatMoney(delivery);
    $('cartGrandTotal').textContent = formatMoney(grandTotal);
  }

  /* ========================================================================
     ONLINE PAYMENT & CHECKOUT
     ======================================================================== */
  function openCheckoutModal() {
    const sourceItems = ui.checkoutItems || state.cart;
    if (!sourceItems.length) {
      showToast('Add at least one item before checking out.');
      return;
    }
    const user = getCurrentUser();
    const cityInput = $('chkCity');
    if (user) {
      $('chkName').value = user.name || '';
      $('chkPhone').value = user.phone || '';
      $('chkAddress').value = user.address || '';
      if (user.location) cityInput.value = user.location;
    } else if (!cityInput.value) {
      cityInput.value = DESTINATIONS[0].name;
    }
    $('chkCityDropdown')?.classList.add('hidden');

    const { enriched, subtotal, discount, delivery, grandTotal } = calculateTotals(sourceItems);
    $('checkoutItemsList').innerHTML = enriched
      .map(
        ({ product: p, qty, lineTotal }) => `
      <div class="chk-item-row">
        <span>${qty} × ${escapeHtml(p.name)} <small style="color:var(--text-muted)">(${escapeHtml(p.unit)} • 👨‍🌾 ${escapeHtml(getSellerName(p.farmerId, p.farmerName))})</small></span>
        <strong>${formatMoney(lineTotal)}</strong>
      </div>`
      )
      .join('');

    $('checkoutTotalsBox').innerHTML = `
      <div class="total-line"><span>Items Subtotal</span><strong>${formatMoney(subtotal)}</strong></div>
      ${discount > 0 ? `<div class="total-line discount-line"><span>Promo (${state.couponCode})</span><strong>-${formatMoney(discount)}</strong></div>` : ''}
      <div class="total-line"><span>Cold-Chain Delivery</span><strong>${delivery === 0 ? 'FREE' : formatMoney(delivery)}</strong></div>
      <div class="total-line grand-total"><span>Total Payable</span><strong>${formatMoney(grandTotal)}</strong></div>`;

    $('paymentProcessingOverlay').classList.add('hidden');
    openModal('checkoutModal');
  }

  function processCheckoutSubmission(e) {
    e.preventDefault();
    const sourceItems = ui.checkoutItems || state.cart;
    const { enriched, delivery, grandTotal } = calculateTotals(sourceItems);
    if (!enriched.length) return;

    const destVal = $('chkCity').value.trim();
    if (!destVal) {
      showToast('Please select or enter a destination village or city.');
      $('chkCity').focus();
      return;
    }

    const method = document.querySelector('input[name="paymentMethod"]:checked')?.value || 'upi';
    if (method === 'upi' && !$('upiIdInput').value.includes('@')) {
      showToast('Please enter a valid UPI ID (e.g. name@okaxis).');
      return;
    }
    if (method === 'card' && $('cardNumber').value.replace(/\s+/g, '').length < 12) {
      showToast('Please enter a valid 16-digit card number.');
      return;
    }

    $('paymentProcessingOverlay').classList.remove('hidden');

    setTimeout(() => {
      const user = getCurrentUser();
      const firstProd = enriched[0].product;
      const newOrderId = `C2M-2026-${Math.floor(1004 + Math.random() * 8990)}`;

      // Deduct stock
      enriched.forEach(({ product, qty }) => {
        product.stock = Math.max(0, product.stock - qty);
      });

      const order = {
        id: newOrderId,
        buyerId: user ? user.id : 'guest',
        buyerName: $('chkName').value.trim(),
        buyerPhone: $('chkPhone').value.trim(),
        origin: firstProd.origin,
        destination: destVal,
        address: $('chkAddress').value.trim(),
        deliverySlot: $('chkDeliverySlot').value,
        paymentMethod: method,
        stage: 0,
        deliveryFee: delivery,
        total: grandTotal,
        createdAt: new Date().toLocaleString(),
        driverId: null,
        driver: { name: 'Pending Pickup Assignment', phone: 'Assigning nearby driver', vehicle: 'C2M Cold-Chain Fleet' },
        items: enriched.map(({ product, qty }) => ({
          productId: product.id,
          name: product.name,
          price: product.price,
          qty,
          unit: product.unit,
          farmerId: product.farmerId,
          farmerName: getSellerName(product.farmerId, product.farmerName)
        }))
      };

      state.orders.unshift(order);
      if (!ui.checkoutItems) {
        state.cart = [];
        state.couponCode = null;
      }
      ui.checkoutItems = null;
      syncAllDashboards();
      closeModal('checkoutModal');
      closeCartDrawer();
      showToast(`Payment successful! Order ${newOrderId} placed 🎉`);
      openTrackingModal(newOrderId);
    }, 1200);
  }

  /* ========================================================================
     INTERACTIVE ORDER TRACKING WITH LIVE GPS MAP (LEAFLET + VECTOR FALLBACK)
     ======================================================================== */
  function getLatLngForPlace(name, fallback = [19.076, 72.8777]) {
    if (!name) return fallback;
    if (LATLNG_COORDS[name]) return LATLNG_COORDS[name];
    const clean = name.toLowerCase();
    const matchKey = Object.keys(LATLNG_COORDS).find((k) => k.toLowerCase().includes(clean.split(',')[0]));
    return matchKey ? LATLNG_COORDS[matchKey] : fallback;
  }

  function haversineKm(c1, c2) {
    const toRad = (d) => (d * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(c2[0] - c1[0]);
    const dLon = toRad(c2[1] - c1[1]);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(c1[0])) * Math.cos(toRad(c2[0])) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  function interpolateLatLng(c1, c2, t) {
    return [c1[0] + (c2[0] - c1[0]) * t, c1[1] + (c2[1] - c1[1]) * t];
  }

  function formatCoords(coord) {
    const latDir = coord[0] >= 0 ? 'N' : 'S';
    const lngDir = coord[1] >= 0 ? 'E' : 'W';
    return `${Math.abs(coord[0]).toFixed(2)}° ${latDir}, ${Math.abs(coord[1]).toFixed(2)}° ${lngDir}`;
  }

  function stopLiveTrackingTicker() {
    if (liveTrackingTimer) {
      clearInterval(liveTrackingTimer);
      liveTrackingTimer = null;
    }
  }

  function startLiveTrackingTicker() {
    stopLiveTrackingTicker();
    if (!ui.liveGpsEnabled) return;
    liveTrackingTimer = setInterval(() => {
      const modal = $('trackingModal');
      if (!modal || modal.classList.contains('hidden')) {
        stopLiveTrackingTicker();
        return;
      }
      const order = state.orders.find((o) => o.id.toUpperCase() === (ui.trackingOrderId || '').toUpperCase());
      if (!order || order.stage >= 4) return;
      ui.liveProgressOffset = (ui.liveProgressOffset + 0.015) % 0.14;
      renderTrackingView(true);
    }, 900);
  }

  function renderLeafletTrackingMap(order, t, originLatLng, destLatLng, curLatLng, orderSellersLabel, isWorld, skipFitBounds) {
    if (typeof L === 'undefined') return false;
    const mapEl = $('liveLeafletMap');
    if (!mapEl) return false;

    if (!leafletMapInstance) {
      leafletMapInstance = L.map('liveLeafletMap', { zoomControl: false, attributionControl: true });
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: '&copy; OpenStreetMap'
      }).addTo(leafletMapInstance);
      leafletRouteLayer = L.layerGroup().addTo(leafletMapInstance);
    }

    leafletRouteLayer.clearLayers();

    const midLatLng = [
      (originLatLng[0] + destLatLng[0]) / 2 + (isWorld ? 4 : 1.1),
      (originLatLng[1] + destLatLng[1]) / 2
    ];
    const fullPathPoints = [];
    for (let i = 0; i <= 24; i++) {
      const s = i / 24;
      fullPathPoints.push([
        (1 - s) * (1 - s) * originLatLng[0] + 2 * (1 - s) * s * midLatLng[0] + s * s * destLatLng[0],
        (1 - s) * (1 - s) * originLatLng[1] + 2 * (1 - s) * s * midLatLng[1] + s * s * destLatLng[1]
      ]);
    }
    const doneSteps = Math.max(1, Math.round(t * 24));
    const completedPathPoints = fullPathPoints.slice(0, doneSteps + 1);
    const livePoint = completedPathPoints[completedPathPoints.length - 1] || curLatLng;

    L.polyline(fullPathPoints, { color: '#64748b', weight: 3.5, dashArray: '7 7', opacity: 0.85 }).addTo(leafletRouteLayer);
    L.polyline(completedPathPoints, { color: '#1b4332', weight: 4.5, opacity: 0.95 }).addTo(leafletRouteLayer);

    const originIcon = L.divIcon({
      className: '',
      html: '<div class="leaflet-pin-badge leaflet-pin-origin">🌾</div>',
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });
    const destIcon = L.divIcon({
      className: '',
      html: '<div class="leaflet-pin-badge leaflet-pin-dest">🏠</div>',
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });
    const courierIcon = L.divIcon({
      className: '',
      html: `<div class="leaflet-live-courier">${isWorld ? '✈️' : '🚚'}</div>`,
      iconSize: [34, 34],
      iconAnchor: [17, 17]
    });

    L.marker(originLatLng, { icon: originIcon })
      .bindPopup(`<strong>🌾 Farm Origin</strong><br/>${escapeHtml(order.origin)}<br/>Seller: ${escapeHtml(orderSellersLabel)}`)
      .addTo(leafletRouteLayer);

    L.marker(destLatLng, { icon: destIcon })
      .bindPopup(`<strong>🏠 Destination</strong><br/>${escapeHtml(order.destination)}<br/>Buyer: ${escapeHtml(order.buyerName)}`)
      .addTo(leafletRouteLayer);

    L.marker(livePoint, { icon: courierIcon })
      .bindPopup(
        `<strong>${isWorld ? '✈️ Live Cargo' : '🚚 Live Courier'}</strong><br/>Order: ${order.id}<br/>Status: ${ORDER_STAGES[order.stage].label}<br/>Buyer: ${escapeHtml(order.buyerName)}`
      )
      .addTo(leafletRouteLayer);

    if (!skipFitBounds) {
      setTimeout(() => {
        if (!leafletMapInstance) return;
        leafletMapInstance.invalidateSize();
        if (isWorld && !GLOBAL_DEST_NAMES.has(order.destination)) {
          leafletMapInstance.setView([20.5, 78.9], 2);
        } else {
          const bounds = L.latLngBounds([originLatLng, destLatLng, livePoint]);
          leafletMapInstance.fitBounds(bounds.pad(0.28), { maxZoom: isWorld ? 5 : 9 });
        }
      }, 40);
    }

    return true;
  }

  function openTrackingModal(orderId) {
    if (orderId) ui.trackingOrderId = orderId;
    else if (!state.orders.some((o) => o.id === ui.trackingOrderId) && state.orders.length) {
      ui.trackingOrderId = state.orders[0].id;
    }
    const activeOrd = state.orders.find((o) => o.id.toUpperCase() === (ui.trackingOrderId || '').toUpperCase());
    ui.mapMode = activeOrd && GLOBAL_DEST_NAMES.has(activeOrd.destination) ? 'world' : 'india';
    ui.liveProgressOffset = 0;
    ui.mapZoom = 1;
    openModal('trackingModal');
    renderTrackingView(false);
    startLiveTrackingTicker();
  }

  function renderTrackingView(isLiveTick = false) {
    // Quick pills for available orders
    $('trackQuickPills').innerHTML = state.orders
      .slice(0, 5)
      .map(
        (o) =>
          `<button type="button" class="cat-pill ${o.id === ui.trackingOrderId ? 'active' : ''}" data-track-id="${o.id}">${o.id} (${escapeHtml(o.buyerName)} • ${ORDER_STAGES[o.stage].label})</button>`
      )
      .join('');

    const order = state.orders.find((o) => o.id.toUpperCase() === (ui.trackingOrderId || '').toUpperCase());
    if (!order) {
      $('trackingInfoCol').innerHTML = `<div class="empty-state"><h3>Order not found</h3><p>Check the Order ID or pick a recent order above.</p></div>`;
      $('orderTrackingSvg').innerHTML = '';
      if ($('liveLeafletMap')) $('liveLeafletMap').classList.add('hidden');
      return;
    }

    const orderSellersList = [...new Set((order.items || []).map((i) => getSellerName(i.farmerId, i.farmerName)))];
    const orderSellersLabel = orderSellersList.join(', ') || 'Verified Farmer';
    const isWorld = ui.mapMode === 'world' || GLOBAL_DEST_NAMES.has(order.destination);
    ui.mapMode = isWorld ? 'world' : 'india';

    document.querySelectorAll('#mapModeSwitch .map-mode-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mapMode === ui.mapMode);
    });

    const gpsBtn = $('toggleLiveGpsBtn');
    if (gpsBtn) {
      gpsBtn.classList.toggle('active', ui.liveGpsEnabled && order.stage < 4);
      gpsBtn.textContent = order.stage >= 4 ? '✓ Delivered' : ui.liveGpsEnabled ? '● Live GPS' : '⏸ Paused';
    }

    const styleBtn = $('toggleMapStyleBtn');
    const hasLeaflet = typeof L !== 'undefined';
    const useLeaflet = hasLeaflet && ui.mapRenderer === 'leaflet';
    if (styleBtn) {
      styleBtn.textContent = useLeaflet ? '🗺️ Street Map' : '🧭 Vector Map';
    }

    $('trackOrderIdInput').value = order.id;
    $('mapRouteLabel').textContent = `${isWorld ? '🌍 World' : '🇮🇳 India'} Live Route: ${order.origin} ➔ ${order.destination} • Buyer: ${order.buyerName}`;

    // Progress t along route [0..1] including smooth live micro-movement when < Delivered
    const progressByStage = [0.05, 0.28, 0.56, 0.82, 1.0];
    const baseT = progressByStage[order.stage] ?? 0.5;
    const t = order.stage >= 4 ? 1.0 : Math.min(0.96, baseT + (ui.liveGpsEnabled ? ui.liveProgressOffset : 0));

    // Real GPS coordinates + Haversine distance
    const originLatLng = getLatLngForPlace(order.origin, [16.9902, 73.312]);
    const destLatLng = getLatLngForPlace(order.destination, [19.076, 72.8777]);
    const curLatLng = interpolateLatLng(originLatLng, destLatLng, t);
    const totalKm = Math.max(25, haversineKm(originLatLng, destLatLng));
    const remainingKm = order.stage >= 4 ? 0 : Math.max(1, Math.round(totalKm * (1 - t)));
    const speedKmh = order.stage >= 4 ? 0 : isWorld ? 780 : 54;

    if ($('mapLiveCoordsBadge')) {
      $('mapLiveCoordsBadge').textContent =
        order.stage >= 4
          ? `✅ Delivered at ${formatCoords(destLatLng)}`
          : `📡 GPS: ${formatCoords(curLatLng)} • ${speedKmh} km/h`;
    }

    // Leaflet Real Map OR Vector Map Fallback
    if ($('liveLeafletMap')) {
      if (useLeaflet) {
        $('liveLeafletMap').classList.remove('hidden');
        $('orderTrackingSvg').classList.add('hidden');
        renderLeafletTrackingMap(order, t, originLatLng, destLatLng, curLatLng, orderSellersLabel, isWorld, isLiveTick);
      } else {
        $('liveLeafletMap').classList.add('hidden');
        $('orderTrackingSvg').classList.remove('hidden');
      }
    }

    const coordsSource = isWorld ? WORLD_COORDS : MAP_COORDS;
    const defaultStart = isWorld ? { x: 555, y: 218 } : { x: 305, y: 280 };
    const defaultEnd = isWorld ? { x: 565, y: 222 } : { x: 405, y: 265 };
    const start = coordsSource[order.origin] || defaultStart;
    let end = coordsSource[order.destination] || defaultEnd;
    if (start.x === end.x && start.y === end.y) {
      end = { x: end.x + 28, y: end.y - 18 };
    }
    const midX = (start.x + end.x) / 2;
    const arcLift = isWorld ? 65 : 55;
    const midY = Math.max(28, Math.min(start.y, end.y) - arcLift);

    const truckX = (1 - t) * (1 - t) * start.x + 2 * (1 - t) * t * midX + t * t * end.x;
    const truckY = (1 - t) * (1 - t) * start.y + 2 * (1 - t) * t * midY + t * t * end.y;

    // Waypoint positions along curve
    const hub1X = (1 - 0.35) * (1 - 0.35) * start.x + 2 * (1 - 0.35) * 0.35 * midX + 0.35 * 0.35 * end.x;
    const hub1Y = (1 - 0.35) * (1 - 0.35) * start.y + 2 * (1 - 0.35) * 0.35 * midY + 0.35 * 0.35 * end.y;
    const hub2X = (1 - 0.72) * (1 - 0.72) * start.x + 2 * (1 - 0.72) * 0.72 * midX + 0.72 * 0.72 * end.x;
    const hub2Y = (1 - 0.72) * (1 - 0.72) * start.y + 2 * (1 - 0.72) * 0.72 * midY + 0.72 * 0.72 * end.y;

    const indiaMapBg = `
      <rect width="800" height="440" fill="#dff0f7"/>
      <rect width="800" height="440" fill="url(#mapGrid)" opacity="0.5"/>
      <!-- India Mainland Silhouette -->
      <path d="M 358 34 L 386 38 L 418 54 L 412 84 L 434 114 L 478 128 L 502 114 L 520 120 L 548 104 L 580 124 L 560 156 L 548 182 L 530 166 L 506 168 L 488 184 L 468 205 L 444 236 L 416 268 L 392 312 L 384 352 L 358 394 L 344 404 L 332 384 L 318 338 L 302 292 L 294 256 L 274 236 L 246 226 L 250 198 L 274 176 L 272 146 L 302 116 L 326 88 L 342 54 Z" fill="#d9efd8" stroke="#2d6a4f" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Sri Lanka Island -->
      <path d="M 372 406 Q 384 404 384 420 Q 380 432 370 426 Q 366 414 372 406 Z" fill="#d9efd8" stroke="#2d6a4f" stroke-width="1.5"/>
      <!-- Regional Water & Map Labels -->
      <text x="165" y="305" text-anchor="middle" font-size="12" font-weight="700" fill="#5c8a9e" letter-spacing="1.5">ARABIAN SEA</text>
      <text x="530" y="300" text-anchor="middle" font-size="12" font-weight="700" fill="#5c8a9e" letter-spacing="1.5">BAY OF BENGAL</text>
      <text x="366" y="138" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2d6a4f" opacity="0.7">Delhi</text>
      <text x="374" y="294" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2d6a4f" opacity="0.7">Hyderabad</text>
      <text x="354" y="354" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2d6a4f" opacity="0.7">Bengaluru</text>
      <text x="456" y="256" text-anchor="start" font-size="9.5" font-weight="700" fill="#2d6a4f" opacity="0.7">Vizag / Araku</text>
      <text x="42" y="32" font-size="12" font-weight="800" fill="#163828">🇮🇳 INDIA COLD-CHAIN TRACKING</text>
    `;

    const worldMapBg = `
      <rect width="800" height="440" fill="#dceef8"/>
      <rect width="800" height="440" fill="url(#mapGrid)" opacity="0.45"/>
      <!-- Equator & Tropic lines -->
      <line x1="0" y1="245" x2="800" y2="245" stroke="#9ec5db" stroke-width="1" stroke-dasharray="5 5"/>
      <!-- North America -->
      <path d="M 62 66 L 160 54 L 245 78 L 238 135 L 210 165 L 185 205 L 152 215 L 122 175 L 88 140 Z" fill="#d7ecd6" stroke="#4a7c59" stroke-width="1.5"/>
      <!-- South America -->
      <path d="M 198 228 L 265 245 L 296 288 L 268 355 L 235 404 L 215 365 L 204 288 Z" fill="#d7ecd6" stroke="#4a7c59" stroke-width="1.5"/>
      <!-- Europe -->
      <path d="M 358 64 L 442 58 L 468 95 L 445 142 L 385 146 L 365 116 Z" fill="#d7ecd6" stroke="#4a7c59" stroke-width="1.5"/>
      <!-- Africa -->
      <path d="M 366 164 L 452 162 L 492 216 L 472 296 L 434 364 L 402 315 L 368 238 Z" fill="#d7ecd6" stroke="#4a7c59" stroke-width="1.5"/>
      <!-- Asia -->
      <path d="M 462 62 L 620 55 L 725 88 L 712 164 L 664 218 L 626 266 L 592 232 L 542 204 L 482 188 L 458 142 Z" fill="#d7ecd6" stroke="#4a7c59" stroke-width="1.5"/>
      <!-- Highlighted India Origin Hub -->
      <path d="M 544 192 L 568 192 L 575 215 L 558 242 L 544 216 Z" fill="#95d5b2" stroke="#1b4332" stroke-width="2"/>
      <!-- Australia -->
      <path d="M 632 296 L 715 292 L 740 342 L 710 384 L 642 368 Z" fill="#d7ecd6" stroke="#4a7c59" stroke-width="1.5"/>
      <text x="558" y="256" text-anchor="middle" font-size="10" font-weight="800" fill="#163828">INDIA</text>
      <text x="155" y="135" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4a7c59">NORTH AMERICA</text>
      <text x="415" y="110" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4a7c59">EUROPE</text>
      <text x="430" y="250" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4a7c59">AFRICA</text>
      <text x="615" y="128" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4a7c59">ASIA</text>
      <text x="685" y="340" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4a7c59">AUSTRALIA</text>
      <text x="36" y="32" font-size="12" font-weight="800" fill="#163828">🌍 WORLD EXPORT &amp; LOGISTICS TRACKING</text>
    `;

    const clampX = (val) => Math.max(92, Math.min(708, val));
    const clampY = (val) => Math.max(46, Math.min(410, val));
    const originShort = order.origin.split(',')[0];
    const destShort = order.destination.split(',')[0];
    const sellerShort = orderSellersLabel.split('(')[0].trim();

    const svgEl = $('orderTrackingSvg');
    svgEl.style.transform = `scale(${ui.mapZoom})`;
    svgEl.innerHTML = `
      <defs>
        <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#b6d4e3" stroke-width="1"/>
        </pattern>
      </defs>
      ${isWorld ? worldMapBg : indiaMapBg}

      <!-- Dashed Full Route -->
      <path d="M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}" fill="none" stroke="#7c9e8b" stroke-width="4.5" stroke-dasharray="9 7"/>
      <!-- Completed Route Highlight -->
      <path d="M ${start.x} ${start.y} Q ${(start.x + truckX) / 2} ${Math.max(24, Math.min(start.y, truckY) - 22)} ${truckX} ${truckY}" fill="none" stroke="#1b4332" stroke-width="5" stroke-linecap="round"/>

      <!-- Intermediate Hubs -->
      <circle cx="${hub1X}" cy="${hub1Y}" r="6.5" fill="${order.stage >= 1 ? '#2d6a4f' : '#ffffff'}" stroke="#1b4332" stroke-width="2.2"/>
      <text x="${hub1X}" y="${hub1Y + 18}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#163828">${isWorld ? 'Export Hub' : 'Collection Hub'}</text>

      <circle cx="${hub2X}" cy="${hub2Y}" r="6.5" fill="${order.stage >= 3 ? '#2d6a4f' : '#ffffff'}" stroke="#1b4332" stroke-width="2.2"/>
      <text x="${hub2X}" y="${hub2Y + 18}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#163828">${isWorld ? 'Customs & Cold-Hub' : 'City Cold-Hub'}</text>

      <!-- Farm Origin / Seller Pin -->
      <circle cx="${start.x}" cy="${start.y}" r="13" fill="#1b4332"/>
      <text x="${start.x}" y="${start.y + 4}" text-anchor="middle" font-size="12">🌾</text>
      <rect x="${clampX(start.x) - 86}" y="${clampY(start.y) - 38}" width="172" height="22" rx="11" fill="#163828"/>
      <text x="${clampX(start.x)}" y="${clampY(start.y) - 23}" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">Seller: ${escapeXml(sellerShort)} (${escapeXml(originShort)})</text>

      <!-- Destination / Buyer Pin -->
      <circle cx="${end.x}" cy="${end.y}" r="13" fill="#d97706"/>
      <text x="${end.x}" y="${end.y + 4}" text-anchor="middle" font-size="12">🏠</text>
      <rect x="${clampX(end.x) - 86}" y="${clampY(end.y) + 18}" width="172" height="22" rx="11" fill="#d97706"/>
      <text x="${clampX(end.x)}" y="${clampY(end.y) + 33}" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">Buyer: ${escapeXml(order.buyerName)} (${escapeXml(destShort)})</text>

      <!-- Animated Live Cold-Chain Courier -->
      <g transform="translate(${truckX}, ${truckY})">
        <circle r="21" fill="#f59e0b" opacity="0.28">
          <animate attributeName="r" values="15;27;15" dur="1.8s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.45;0.05;0.45" dur="1.8s" repeatCount="indefinite"/>
        </circle>
        <circle r="14" fill="#ffffff" stroke="#163828" stroke-width="2.8"/>
        <text y="5" text-anchor="middle" font-size="14">${isWorld ? '✈️' : '🚚'}</text>
      </g>
    `;

    // Telemetry updates
    const etas = ['Tomorrow, 11:00 AM', 'Tomorrow, 9:00 AM', 'Today, 6:30 PM', 'Arriving in 22 mins', 'Delivered ✓'];
    $('telTemp').textContent = order.stage === 4 ? 'Handed Over' : '4.2°C';
    $('telHumidity').textContent = '76%';
    $('telDistance').textContent = `${remainingKm.toLocaleString('en-IN')} km`;
    $('telEta').textContent = etas[order.stage] ?? 'On Time';

    $('simulateStepBtn').disabled = order.stage >= 4;
    $('simulateStepBtn').textContent = order.stage >= 4 ? 'Delivered ✓' : 'Simulate Next Stop ▶';

    if (isLiveTick && $('trackingInfoCol').innerHTML) {
      return;
    }

    // Timeline & Order info
    const timelineHtml = ORDER_STAGES.map((st, idx) => {
      const cls = idx < order.stage ? 'completed' : idx === order.stage ? 'current' : '';
      return `
        <div class="timeline-step ${cls}">
          <div class="timeline-dot"></div>
          <h4>${st.label}</h4>
          <small>${st.desc}</small>
        </div>`;
    }).join('');

    const orderItemsMini = (order.items || [])
      .map((i) => `${i.qty} × ${escapeHtml(i.name)}`)
      .join(', ');

    $('trackingInfoCol').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <strong style="font-size:1rem;">${order.id}</strong>
        <span class="status-badge status-${order.stage}">${ORDER_STAGES[order.stage].label}</span>
      </div>
      <div class="detail-buyers-box" style="margin-bottom:12px;">
        <div><strong>🛒 Bought By (Buyer):</strong> ${escapeHtml(order.buyerName)}</div>
        <div style="margin-top:3px;"><strong>👨‍🌾 Sold By (Seller):</strong> ${escapeHtml(orderSellersLabel)}</div>
        <div style="margin-top:3px;font-size:0.78rem;"><strong>📦 Items:</strong> ${orderItemsMini}</div>
      </div>
      <div style="font-size:0.84rem;color:var(--text-muted);margin-bottom:14px;">
        <div><strong>Destination:</strong> ${escapeHtml(order.destination)}</div>
        <div><strong>Address:</strong> ${escapeHtml(order.address)}</div>
        <div><strong>Total Paid:</strong> ${formatMoney(order.total)} (${order.paymentMethod.toUpperCase()})</div>
      </div>
      <div style="background:var(--bg-surface);border:1px solid var(--border);border-radius:10px;padding:10px 12px;margin-bottom:16px;font-size:0.83rem;">
        <strong>🚚 Cold-Chain Courier:</strong> ${escapeHtml(order.driver?.name || 'Assigned Driver')}<br/>
        <span style="color:var(--text-muted);">${escapeHtml(order.driver?.vehicle || 'EcoVan')} • ${escapeHtml(order.driver?.phone || '')}</span>
      </div>
      <h4 style="margin:0 0 12px;">Live Delivery Timeline</h4>
      <div>${timelineHtml}</div>
    `;
  }

  /* ========================================================================
     AUTHENTICATION (BUYER, SELLER, ADMIN)
     ======================================================================== */
  function openAuthModal(mode = 'login', role = 'buyer') {
    const activeUser = getCurrentUser();
    if (activeUser && activeUser.role !== role) {
      const activeRoleLabel =
        activeUser.role === 'seller' ? 'Seller / Farmer' : activeUser.role === 'delivery' ? 'Delivery Partner' : 'Buyer';
      showToast(`Already signed in as ${activeRoleLabel}. Sign Out first to open another login.`);
      switchView(activeUser.role);
      return;
    }
    if (activeUser && activeUser.role === role) {
      switchView(activeUser.role);
      return;
    }
    ui.authMode = mode;
    ui.authRole = role;
    if ($('loginEmail')) $('loginEmail').value = '';
    if ($('loginPassword')) $('loginPassword').value = '';
    syncAuthModalUI();
    openModal('authModal');
  }

  function syncAuthModalUI() {
    const roleMeta = {
      buyer: {
        badge: '🛒 Buyer Portal Only',
        badgeClass: 'role-pill role-buyer',
        loginTitle: '🛒 Buyer Login',
        regTitle: '🛒 Create Buyer Account',
        sub: 'Sign in with your Buyer account to open only your Buyer Dashboard.',
        btn: 'Sign In to Buyer Dashboard',
        regBtn: 'Create Buyer Account',
        placeholder: 'e.g. ananya@buyer.com'
      },
      seller: {
        badge: '🌾 Seller / Farmer Portal Only',
        badgeClass: 'role-pill role-seller',
        loginTitle: '🌾 Seller / Farmer Login',
        regTitle: '🌾 Register Farmer / Seller Account',
        sub: 'Sign in with your Seller account to open only your Farm Dashboard.',
        btn: 'Sign In to Farm Dashboard',
        regBtn: 'Create Seller Account',
        placeholder: 'e.g. rajesh@greenvalleyfarm.com'
      },
      delivery: {
        badge: '🚚 Delivery Partner Portal Only',
        badgeClass: 'role-pill role-delivery',
        loginTitle: '🚚 Delivery Partner Login',
        regTitle: '🚚 Register Delivery Partner Account',
        sub: 'Sign in with your Delivery account to open only your Delivery Hub.',
        btn: 'Sign In to Delivery Hub',
        regBtn: 'Create Delivery Account',
        placeholder: 'e.g. suresh@delivery.com'
      }
    };
    const meta = roleMeta[ui.authRole] || roleMeta.buyer;

    if ($('authSingleRoleBadge')) {
      $('authSingleRoleBadge').textContent = meta.badge;
      $('authSingleRoleBadge').className = meta.badgeClass;
    }
    if ($('authRoleSelector')) {
      $('authRoleSelector').classList.add('hidden');
    }

    $('authModeLoginBtn').classList.toggle('active', ui.authMode === 'login');
    $('authModeRegisterBtn').classList.toggle('active', ui.authMode === 'register');
    $('loginForm').classList.toggle('hidden', ui.authMode !== 'login');
    $('registerForm').classList.toggle('hidden', ui.authMode !== 'register');

    $('authModalTitle').textContent = ui.authMode === 'login' ? meta.loginTitle : meta.regTitle;
    $('authModalSubtitle').textContent = meta.sub;
    $('loginSubmitBtn').textContent = meta.btn;
    $('registerSubmitBtn').textContent = meta.regBtn;
    $('loginEmail').placeholder = meta.placeholder;

    document.querySelectorAll('#authRoleSelector .role-option').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.role === ui.authRole);
    });

    document.querySelectorAll('[data-demo-role]').forEach((btn) => {
      btn.classList.toggle('hidden', btn.dataset.demoRole !== ui.authRole);
    });

    $('sellerOnlyFields').classList.toggle('hidden', ui.authRole !== 'seller');
    $('deliveryOnlyFields').classList.toggle('hidden', ui.authRole !== 'delivery');
    $('buyerAddressWrap').classList.toggle('hidden', ui.authRole !== 'buyer');
    $('regFarmName').required = ui.authRole === 'seller';
    $('regVehicle').required = ui.authRole === 'delivery';
    syncDemoButtonState();
  }

  function hasValidLoginInputs() {
    const email = ($('loginEmail')?.value || '').trim().toLowerCase();
    const pass = $('loginPassword')?.value || '';
    return {
      ok: email.includes('@') && email.length >= 4 && pass.length >= 4,
      email,
      pass
    };
  }

  function syncDemoButtonState() {
    const { ok } = hasValidLoginInputs();
    const hintEl = $('demoLoginHint');
    if (hintEl) {
      hintEl.textContent = ok
        ? 'Login details entered! Click below to open Demo:'
        : 'Enter Email & Password above to enable Demo Login:';
    }
    document.querySelectorAll('[data-demo-role]').forEach((btn) => {
      btn.classList.toggle('demo-btn-locked', !ok);
      btn.classList.toggle('demo-btn-ready', ok);
    });
  }

  function loginWithDemo(role) {
    const { ok, email, pass } = hasValidLoginInputs();
    if (!ok) {
      showToast('Please enter Email Address and Password above first!');
      if ($('loginEmail') && !($('loginEmail').value || '').trim().includes('@')) {
        $('loginEmail').focus();
      } else if ($('loginPassword')) {
        $('loginPassword').focus();
      }
      return;
    }

    const existingByEmail = state.users.find((u) => u.email.toLowerCase() === email);
    if (existingByEmail && existingByEmail.role !== role && existingByEmail.role !== 'admin') {
      const expectedName =
        existingByEmail.role === 'seller'
          ? 'Seller / Farmer'
          : existingByEmail.role === 'delivery'
          ? 'Delivery Partner'
          : 'Buyer';
      showToast(`This email is a ${expectedName} account. Please open ${expectedName} Login!`);
      return;
    }

    const targetUser =
      existingByEmail && existingByEmail.role === role && existingByEmail.password === pass
        ? existingByEmail
        : state.users.find((u) => u.role === role);
    if (!targetUser) return;
    setCurrentUserId(targetUser.id);
    saveState();
    closeModal('authModal');
    showToast(`Signed in as ${targetUser.name} (${role.toUpperCase()})`);
    switchView(role);
  }

  function logoutUser() {
    setCurrentUserId(null);
    saveState();
    showToast('Signed out successfully.');
    switchView('storefront');
  }

  /* ========================================================================
     DASHBOARDS: BUYER, SELLER, ADMIN
     ======================================================================== */
  function setupDashTabs(tabsContainerId) {
    const container = $(tabsContainerId);
    container.querySelectorAll('.dash-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        container.querySelectorAll('.dash-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        const section = container.closest('.dashboard-section');
        section.querySelectorAll('.dash-panel').forEach((p) => p.classList.remove('active'));
        $(`${tab.dataset.tab}-panel`).classList.add('active');
      });
    });
  }

  function renderOrderCardHtml(order, roleMode) {
    const user = getCurrentUser();
    const orderSellers = new Set();
    const chips = order.items
      .map((i) => {
        const sName = getSellerName(i.farmerId, i.farmerName);
        orderSellers.add(sName);
        return `<span class="order-item-chip">${i.qty} × ${escapeHtml(i.name)} (${formatMoney(i.price * i.qty)}) • 👨‍🌾 ${escapeHtml(sName)}</span>`;
      })
      .join('');
    const sellersSummary = [...orderSellers].join(', ') || 'Verified Farmer';

    let actionBtns = `<button type="button" class="btn btn-primary btn-sm" data-track-order="${order.id}">🗺️ Track on Map</button>`;
    if (roleMode === 'buyer') {
      actionBtns += `<button type="button" class="btn btn-outline btn-sm" data-reorder="${order.id}">🔄 Reorder</button>`;
      if (order.stage === 0) {
        actionBtns += `<button type="button" class="btn btn-danger-outline btn-sm" data-cancel-order="${order.id}">✕ Cancel</button>`;
      }
    }
    if ((roleMode === 'seller' || roleMode === 'admin' || roleMode === 'delivery') && order.stage < 4) {
      actionBtns += `<button type="button" class="btn btn-amber btn-sm" data-advance-order="${order.id}">Advance ➔ ${ORDER_STAGES[order.stage + 1].label}</button>`;
    }
    if (roleMode === 'delivery' && order.stage < 4) {
      actionBtns += `<button type="button" class="btn btn-primary btn-sm" data-mark-delivered="${order.id}">✅ Mark Delivered</button>`;
    }
    if (roleMode === 'delivery-open') {
      actionBtns += `<button type="button" class="btn btn-outline btn-sm" data-claim-delivery="${order.id}">🚚 Claim Pickup</button>`;
    }

    let roleEarningsHtml = '';
    if (roleMode === 'seller' && user) {
      const myRev = order.items
        .filter((i) => i.farmerId === user.id)
        .reduce((sum, i) => sum + i.price * i.qty, 0);
      roleEarningsHtml = `<span class="seller-earnings-pill">Your Share: ${formatMoney(myRev)}</span>`;
    } else if ((roleMode === 'delivery' || roleMode === 'delivery-open')) {
      roleEarningsHtml = `<span class="seller-earnings-pill">Payout: ${formatMoney(getOrderDeliveryPayout(order))}</span>`;
    }

    return `
      <div class="order-card">
        <div class="order-card-head">
          <div>
            <strong>Order ${order.id}</strong>
            <div style="font-size:0.8rem;color:var(--text-muted);">${escapeHtml(order.createdAt)} • ${escapeHtml(order.origin)} ➔ ${escapeHtml(order.destination)}</div>
          </div>
          <span class="status-badge status-${order.stage}">${ORDER_STAGES[order.stage].label}</span>
        </div>
        <div class="order-items-mini">${chips}</div>
        <div class="order-card-foot">
          <div>
            <strong>Total: ${formatMoney(order.total)}</strong>
            ${roleEarningsHtml}
            <span style="font-size:0.8rem;color:var(--text-muted);margin-left:8px;">Buyer: <strong>${escapeHtml(order.buyerName)}</strong> • Seller: <strong>${escapeHtml(sellersSummary)}</strong> (${order.paymentMethod.toUpperCase()})</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">${actionBtns}</div>
        </div>
      </div>`;
  }

  // --- BUYER DASHBOARD ---
  function renderBuyerDashboard() {
    const user = getCurrentUser();
    if (!user || user.role !== 'buyer') return;

    $('buyerWelcomeHeading').textContent = `Welcome, ${user.name}`;
    const myOrders = state.orders.filter((o) => o.buyerId === user.id);
    const activeOrders = myOrders.filter((o) => o.stage < 4);
    const deliveredOrders = myOrders.filter((o) => o.stage === 4);
    const totalSpent = myOrders.reduce((s, o) => s + o.total, 0);
    const activeSpent = activeOrders.reduce((s, o) => s + o.total, 0);
    const deliveredSpent = deliveredOrders.reduce((s, o) => s + o.total, 0);
    const myWish = getWishlist();
    const completionPct = myOrders.length ? Math.round((deliveredOrders.length / myOrders.length) * 100) : 0;

    $('buyerStatsGrid').innerHTML = `
      <div class="dash-stat-card"><span>Total Orders</span><strong>${myOrders.length}</strong><small class="dash-stat-sub">${myWish.length} saved in wishlist</small></div>
      <div class="dash-stat-card"><span>Active Orders</span><strong>${activeOrders.length}</strong><small class="dash-stat-sub">${formatMoney(activeSpent)} in progress</small></div>
      <div class="dash-stat-card"><span>Delivered Orders</span><strong>${deliveredOrders.length}</strong><small class="dash-stat-sub">${formatMoney(deliveredSpent)} completed</small></div>
      <div class="dash-stat-card"><span>Total Spent</span><strong>${formatMoney(totalSpent)}</strong><small class="dash-stat-sub">${completionPct}% delivered</small></div>
    `;

    // Populate in-dashboard Shop Fresh Crops filters & grid
    const shopCatSelect = $('buyerShopCategoryFilter');
    if (shopCatSelect.options.length <= 1) {
      shopCatSelect.innerHTML =
        '<option value="All">All Categories</option>' +
        CATEGORIES.map((c) => `<option value="${c.id}">${c.icon} ${c.name}</option>`).join('');
    }
    const shopCat = shopCatSelect.value || 'All';
    const shopQuery = ($('buyerShopSearch').value || '').trim().toLowerCase();
    const shopSort = $('buyerShopSort').value || 'featured';
    let shopList = state.products.filter((p) => {
      if (shopCat !== 'All' && p.category !== shopCat) return false;
      if (shopQuery) {
        const hay = `${p.name} ${p.category} ${p.origin} ${p.farmerName}`.toLowerCase();
        if (!hay.includes(shopQuery)) return false;
      }
      return true;
    });
    if (shopSort === 'price-asc') shopList = shopList.slice().sort((a, b) => a.price - b.price);
    else if (shopSort === 'price-desc') shopList = shopList.slice().sort((a, b) => b.price - a.price);
    else if (shopSort === 'rating') shopList = shopList.slice().sort((a, b) => b.rating - a.rating);

    $('buyerShopGrid').innerHTML = shopList.length
      ? shopList.slice(0, 24).map(renderProductCardHtml).join('')
      : '<div class="empty-state" style="grid-column:1/-1;"><h3>No matching produce found</h3><p>Try another category or search term.</p></div>';

    // Filter Buyer Orders
    const orderFilter = $('buyerOrderStatusFilter').value || 'all';
    const filteredOrders = myOrders.filter((o) => {
      if (orderFilter === 'active') return o.stage < 4;
      if (orderFilter === 'delivered') return o.stage === 4;
      return true;
    });

    $('buyerOrdersList').innerHTML = filteredOrders.length
      ? filteredOrders.map((o) => renderOrderCardHtml(o, 'buyer')).join('')
      : '<div class="empty-state"><h3>No matching orders</h3><p>Shop fresh produce from the tab above to place your first farm-direct order.</p></div>';

    const wishProducts = state.products.filter((p) => myWish.includes(p.id));
    $('buyerWishlistGrid').innerHTML = wishProducts.length
      ? wishProducts.map(renderProductCardHtml).join('')
      : '<div class="empty-state" style="grid-column:1/-1;"><h3>No saved items yet</h3><p>Tap the heart icon on any produce card to save it here.</p></div>';

    $('buyerProfName').value = user.name || '';
    $('buyerProfEmail').value = user.email || '';
    $('buyerProfPhone').value = user.phone || '';
    $('buyerProfCity').value = user.location || '';
    $('buyerProfAddress').value = user.address || '';
  }

  // --- SELLER (FARMER) DASHBOARD ---
  function renderSellerDashboard() {
    const user = getCurrentUser();
    if (!user || user.role !== 'seller') return;

    $('sellerWelcomeHeading').textContent = user.farmName || user.name;
    $('sellerStatusSubtitle').textContent = `Farmer: ${user.name} • 📍 ${user.location} • Status: ${user.status === 'verified' ? '✓ Verified Seller' : '⏳ Pending Admin Approval'}`;

    const myProducts = state.products.filter((p) => p.farmerId === user.id);
    const myOrders = state.orders.filter((o) => o.items.some((i) => i.farmerId === user.id));
    const getMyOrderRev = (o) => o.items.filter((i) => i.farmerId === user.id).reduce((s, i) => s + i.price * i.qty, 0);
    const activeSellerOrders = myOrders.filter((o) => o.stage < 4);
    const deliveredSellerOrders = myOrders.filter((o) => o.stage === 4);
    const deliveredRevenue = deliveredSellerOrders.reduce((sum, o) => sum + getMyOrderRev(o), 0);
    const pendingRevenue = activeSellerOrders.reduce((sum, o) => sum + getMyOrderRev(o), 0);
    const totalUnits = myProducts.reduce((s, p) => s + p.stock, 0);
    const lowStock = myProducts.filter((p) => p.stock > 0 && p.stock < 15).length;
    const outOfStock = myProducts.filter((p) => p.stock <= 0).length;

    $('sellerStatsGrid').innerHTML = `
      <div class="dash-stat-card"><span>Delivered Revenue</span><strong>${formatMoney(deliveredRevenue)}</strong><small class="dash-stat-sub">${formatMoney(pendingRevenue)} pending delivery</small></div>
      <div class="dash-stat-card"><span>Customer Orders</span><strong>${myOrders.length}</strong><small class="dash-stat-sub">${activeSellerOrders.length} active • ${deliveredSellerOrders.length} delivered</small></div>
      <div class="dash-stat-card"><span>Active Crops Listed</span><strong>${myProducts.length}</strong><small class="dash-stat-sub">${totalUnits} units in stock</small></div>
      <div class="dash-stat-card"><span>Low Stock Alerts</span><strong>${lowStock + outOfStock}</strong><small class="dash-stat-sub">${outOfStock} out of stock</small></div>
    `;

    const sOrderFilter = $('sellerOrderStatusFilter').value || 'all';
    const filteredOrders = myOrders.filter((o) => {
      if (sOrderFilter === 'active') return o.stage < 4;
      if (sOrderFilter === 'delivered') return o.stage === 4;
      return true;
    });

    $('sellerOrdersList').innerHTML = filteredOrders.length
      ? filteredOrders.map((o) => renderOrderCardHtml(o, 'seller')).join('')
      : '<div class="empty-state"><h3>No matching farm orders</h3><p>Your fresh listings are live on the marketplace.</p></div>';

    const sellerCatFilter = $('sellerCategoryFilter');
    if (sellerCatFilter.options.length <= 1) {
      sellerCatFilter.innerHTML =
        '<option value="All">All Categories</option>' +
        CATEGORIES.map((c) => `<option value="${c.id}">${c.icon} ${c.name}</option>`).join('');
    }
    const selCat = sellerCatFilter.value || 'All';
    const q = ($('sellerProductSearch').value || '').toLowerCase();
    const filteredProds = myProducts.filter((p) => {
      if (selCat !== 'All' && p.category !== selCat) return false;
      if (q && !p.name.toLowerCase().includes(q) && !p.category.toLowerCase().includes(q)) return false;
      return true;
    });

    $('sellerProductsTbody').innerHTML = filteredProds.length
      ? filteredProds
          .map(
            (p) => {
              const pStats = getProductPurchaseStats(p.id);
              return `
      <tr>
        <td><div class="table-prod-cell"><img data-prod-img="${p.id}" src="${getProductImage(p)}" alt=""/><div><strong>${escapeHtml(p.name)}</strong><br/><small>${escapeHtml(p.unit)}</small></div></div></td>
        <td>${escapeHtml(p.category)}</td>
        <td>${formatMoney(p.price)}</td>
        <td>
          <div class="stock-inline-group">
            <button type="button" class="stock-mini-btn" data-seller-stock-adj="${p.id}" data-delta="-5" title="Decrease stock by 5">-5</button>
            <strong>${p.stock}</strong>
            <button type="button" class="stock-mini-btn" data-seller-stock-adj="${p.id}" data-delta="5" title="Increase stock by 5">+5</button>
            ${p.stock < 15 ? '<span class="stock-low-tag">Low</span>' : ''}
          </div>
        </td>
        <td><strong>${pStats.buyersCount}</strong> ${pStats.buyersCount === 1 ? 'buyer' : 'buyers'} (${pStats.unitsSold} sold)<br/><small class="buyer-names-sub">${pStats.buyerSummaries.length ? escapeHtml(pStats.buyerSummaries.join(', ')) : 'No buyers yet'}</small></td>
        <td>★ ${p.rating}</td>
        <td>
          <button type="button" class="btn btn-outline btn-sm" data-seller-edit="${p.id}">Edit</button>
          <button type="button" class="btn btn-danger-outline btn-sm" data-seller-del="${p.id}">Delete</button>
        </td>
      </tr>`;
            }
          )
          .join('')
      : '<tr><td colspan="7" style="text-align:center;padding:24px;color:var(--text-muted);">No matching products found. Click "➕ List New Product" to add fresh harvests.</td></tr>';

    // Populate category dropdown in Add Product form
    const catSelect = $('prodCategory');
    if (!catSelect.options.length) {
      catSelect.innerHTML = CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join('');
    }
    if (!$('editProductId').value && !$('prodOrigin').value) {
      $('prodOrigin').value = user.location || '';
    }

    $('sellerProfName').value = user.name || '';
    $('sellerProfFarmName').value = user.farmName || '';
    $('sellerProfLocation').value = user.location || '';
    $('sellerProfPhone').value = user.phone || '';
    $('sellerProfSpecialty').value = user.specialty || '';
  }

  // --- DELIVERY PARTNER DASHBOARD ---
  function renderDeliveryDashboard() {
    const user = getCurrentUser();
    if (!user || user.role !== 'delivery') return;

    const isOnDuty = user.onDuty !== false;
    $('deliveryWelcomeHeading').textContent = `${user.name} — Delivery Hub`;
    $('deliveryStatusSubtitle').textContent = `🚚 ${user.vehicle || 'Cold-Chain Van'} • 📍 ${user.location || 'Regional Route'} • ${isOnDuty ? '🟢 On Duty' : '⏸️ Off Duty'}`;
    $('deliveryToggleStatusBtn').textContent = isOnDuty ? '🟢 On Duty' : '⏸️ Off Duty';

    const assignedOrders = state.orders.filter((o) => o.driverId === user.id);
    const activeAssigned = assignedOrders.filter((o) => o.stage < 4);
    const completedAssigned = assignedOrders.filter((o) => o.stage === 4);
    const availableOrders = state.orders.filter((o) => !o.driverId && o.stage < 4);
    const earnedPayout = completedAssigned.reduce((s, o) => s + getOrderDeliveryPayout(o), 0);
    const pendingPayout = activeAssigned.reduce((s, o) => s + getOrderDeliveryPayout(o), 0);
    const completionRate = assignedOrders.length ? Math.round((completedAssigned.length / assignedOrders.length) * 100) : 0;

    $('deliveryStatsGrid').innerHTML = `
      <div class="dash-stat-card"><span>Assigned Deliveries</span><strong>${assignedOrders.length}</strong><small class="dash-stat-sub">${availableOrders.length} open pickup(s)</small></div>
      <div class="dash-stat-card"><span>Pending / In Transit</span><strong>${activeAssigned.length}</strong><small class="dash-stat-sub">${formatMoney(pendingPayout)} pending payout</small></div>
      <div class="dash-stat-card"><span>Completed Drops</span><strong>${completedAssigned.length}</strong><small class="dash-stat-sub">${completionRate}% completion rate</small></div>
      <div class="dash-stat-card"><span>Earned Payouts</span><strong>${formatMoney(earnedPayout)}</strong><small class="dash-stat-sub">From ${completedAssigned.length} delivered order(s)</small></div>
    `;

    const filterVal = $('deliveryAssignedFilter').value || 'all';
    const filteredAssigned = assignedOrders.filter((o) => {
      if (filterVal === 'active') return o.stage < 4;
      if (filterVal === 'delivered') return o.stage === 4;
      return true;
    });

    $('deliveryAssignedList').innerHTML = filteredAssigned.length
      ? filteredAssigned.map((o) => renderOrderCardHtml(o, 'delivery')).join('')
      : '<div class="empty-state"><h3>No assigned deliveries here</h3><p>Check "Available Pickups" to claim an open farm-to-door order.</p></div>';

    $('deliveryAvailableList').innerHTML = availableOrders.length
      ? availableOrders.map((o) => renderOrderCardHtml(o, 'delivery-open')).join('')
      : '<div class="empty-state"><h3>All pickups are claimed</h3><p>New orders placed by buyers will appear here for pickup.</p></div>';

    $('delProfName').value = user.name || '';
    $('delProfPhone').value = user.phone || '';
    $('delProfVehicle').value = user.vehicle || '';
    $('delProfZone').value = user.location || '';
  }

  // --- ADMIN DASHBOARD ---
  function renderAdminDashboard() {
    const user = getCurrentUser();
    if (!user || user.role !== 'admin') return;

    const gmv = state.orders.reduce((s, o) => s + o.total, 0);
    const farmersCount = state.users.filter((u) => u.role === 'seller').length;
    const buyersCount = state.users.filter((u) => u.role === 'buyer').length;

    $('adminStatsGrid').innerHTML = `
      <div class="dash-stat-card"><span>Platform GMV</span><strong>${formatMoney(gmv)}</strong></div>
      <div class="dash-stat-card"><span>Total Orders</span><strong>${state.orders.length}</strong></div>
      <div class="dash-stat-card"><span>Verified Farmers</span><strong>${farmersCount}</strong></div>
      <div class="dash-stat-card"><span>Catalog Listings</span><strong>${state.products.length}</strong></div>
    `;

    // Category breakdown chart
    const maxCatCount = Math.max(...CATEGORIES.map((c) => state.products.filter((p) => p.category === c.id).length), 1);
    $('adminCategoryChart').innerHTML = CATEGORIES.map((c) => {
      const count = state.products.filter((p) => p.category === c.id).length;
      const pct = Math.round((count / maxCatCount) * 100);
      return `
        <div class="bar-row">
          <div class="bar-label"><span>${c.icon} ${c.name}</span><span>${count} products</span></div>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
        </div>`;
    }).join('');

    // Order pipeline
    $('adminOrderPipeline').innerHTML = ORDER_STAGES.map((st, idx) => {
      const count = state.orders.filter((o) => o.stage === idx).length;
      return `
        <div class="pipeline-item">
          <div><strong>${st.label}</strong><br/><small style="color:var(--text-muted)">${st.desc}</small></div>
          <span class="status-badge status-${idx}">${count} orders</span>
        </div>`;
    }).join('');

    $('adminOrdersList').innerHTML = state.orders.map((o) => renderOrderCardHtml(o, 'admin')).join('');

    // Users Table
    const roleFilter = $('adminUserRoleFilter').value;
    const usersList = state.users.filter((u) => roleFilter === 'all' || u.role === roleFilter);
    $('adminUsersTbody').innerHTML = usersList
      .map((u) => {
        const toggleLabel = u.role === 'seller' ? (u.status === 'verified' ? 'Suspend' : 'Verify') : u.status === 'suspended' ? 'Activate' : 'Suspend';
        return `
        <tr>
          <td><strong>${escapeHtml(u.farmName || u.name)}</strong><br/><small>${escapeHtml(u.name)}</small></td>
          <td><span class="role-pill role-${u.role}">${u.role.toUpperCase()}</span></td>
          <td>${escapeHtml(u.email)}<br/><small>${escapeHtml(u.phone || '')}</small></td>
          <td>${escapeHtml(u.location || '')}</td>
          <td><span class="status-badge ${u.status === 'suspended' ? 'status-3' : 'status-4'}">${escapeHtml(u.status)}</span></td>
          <td>
            ${
              u.id !== user.id
                ? `<button type="button" class="btn btn-outline btn-sm" data-admin-toggle-user="${u.id}">${toggleLabel}</button>`
                : '<small style="color:var(--text-muted)">Current Admin</small>'
            }
          </td>
        </tr>`;
      })
      .join('');

    // Products moderation table
    const pq = ($('adminProductSearch').value || '').toLowerCase();
    const prods = state.products.filter(
      (p) => p.name.toLowerCase().includes(pq) || p.category.toLowerCase().includes(pq) || p.farmerName.toLowerCase().includes(pq)
    );
    $('adminProductsTbody').innerHTML = prods
      .slice(0, 40)
      .map(
        (p) => `
      <tr>
        <td><div class="table-prod-cell"><img data-prod-img="${p.id}" src="${getProductImage(p)}" alt=""/><strong>${escapeHtml(p.name)}</strong></div></td>
        <td>${escapeHtml(p.category)}</td>
        <td><small>${escapeHtml(p.farmerName)}</small></td>
        <td>${formatMoney(p.price)}</td>
        <td>${p.stock}</td>
        <td><button type="button" class="btn btn-danger-outline btn-sm" data-admin-del-prod="${p.id}">Remove</button></td>
      </tr>`
      )
      .join('');
  }

  /* ========================================================================
     EVENT LISTENERS & INITIALIZATION
     ======================================================================== */
  function setupSearchableCityDropdown() {
    const input = $('chkCity');
    const toggleBtn = $('chkCityToggle');
    const dropdown = $('chkCityDropdown');
    const box = $('chkCityCombobox');
    if (!input || !dropdown || !toggleBtn || !box) return;

    let activeIdx = -1;

    const renderOptions = (filterText = '') => {
      const q = filterText.trim().toLowerCase();
      const filtered = DESTINATIONS.filter((d) => d.name.toLowerCase().includes(q) || d.type.toLowerCase().includes(q));
      activeIdx = -1;

      if (!filtered.length) {
        dropdown.innerHTML = `<div class="searchable-empty">No matching city or village. You can still type your village name.</div>`;
        return;
      }

      const villages = filtered.filter((d) => d.type === 'Village');
      const cities = filtered.filter((d) => d.type === 'City');
      let html = '';

      if (villages.length) {
        html += `<div class="searchable-group-label">🏡 Villages</div>`;
        html += villages
          .map(
            (v) =>
              `<button type="button" class="searchable-option" role="option" data-city-val="${escapeHtml(v.name)}"><span>${escapeHtml(v.name)}</span><small>Village</small></button>`
          )
          .join('');
      }
      if (cities.length) {
        html += `<div class="searchable-group-label">🏙️ Cities</div>`;
        html += cities
          .map(
            (c) =>
              `<button type="button" class="searchable-option" role="option" data-city-val="${escapeHtml(c.name)}"><span>${escapeHtml(c.name)}</span><small>City</small></button>`
          )
          .join('');
      }
      dropdown.innerHTML = html;
    };

    const openList = (showAll = false) => {
      renderOptions(showAll ? '' : input.value);
      dropdown.classList.remove('hidden');
    };

    const closeList = () => {
      dropdown.classList.add('hidden');
    };

    input.addEventListener('focus', () => openList(true));
    input.addEventListener('input', () => openList(false));

    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (dropdown.classList.contains('hidden')) {
        openList(true);
        input.focus();
      } else {
        closeList();
      }
    });

    dropdown.addEventListener('click', (e) => {
      const opt = e.target.closest('.searchable-option');
      if (!opt) return;
      input.value = opt.dataset.cityVal;
      closeList();
    });

    input.addEventListener('keydown', (e) => {
      const opts = [...dropdown.querySelectorAll('.searchable-option')];
      if (!opts.length || dropdown.classList.contains('hidden')) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % opts.length;
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + opts.length) % opts.length;
      } else if (e.key === 'Enter' && activeIdx >= 0) {
        e.preventDefault();
        input.value = opts[activeIdx].dataset.cityVal;
        closeList();
        return;
      } else if (e.key === 'Escape') {
        closeList();
        return;
      } else {
        return;
      }
      opts.forEach((o, i) => o.classList.toggle('active', i === activeIdx));
      opts[activeIdx]?.scrollIntoView({ block: 'nearest' });
    });

    document.addEventListener('click', (e) => {
      if (!box.contains(e.target)) closeList();
    });
  }

  function bindEvents() {
    setupSearchableCityDropdown();
    // Language switcher (English / Telugu / Hindi)
    $('langSelect')?.addEventListener('change', (e) => {
      state.lang = e.target.value;
      saveState();
      applyLanguage();
      updateNavUI();
      renderStorefront();
      renderCartDrawer();
      if (ui.activeView !== 'storefront') switchView(ui.activeView);
    });

    // Currency toggle
    $('currencyToggleBtn').addEventListener('click', () => {
      state.currency = state.currency === 'INR' ? 'USD' : 'INR';
      saveState();
      updateNavUI();
      renderStorefront();
      renderCartDrawer();
      if (ui.activeView !== 'storefront') switchView(ui.activeView);
    });

    // Global & Mobile Search
    const runSearch = (query) => {
      ui.search = query;
      ui.page = 1;
      if (ui.activeView !== 'storefront') switchView('storefront');
      renderCatalog();
      document.getElementById('catalogSection').scrollIntoView({ behavior: 'smooth' });
    };

    $('navSearchForm').addEventListener('submit', (e) => {
      e.preventDefault();
      runSearch($('globalSearchInput').value);
    });
    $('globalSearchInput').addEventListener('input', (e) => {
      ui.search = e.target.value;
      ui.page = 1;
      renderCatalog();
    });
    $('mobileSearchForm').addEventListener('submit', (e) => {
      e.preventDefault();
      $('mobileMenu').classList.remove('open');
      runSearch($('mobileSearchInput').value);
    });

    // Mobile Menu
    $('hamburgerBtn').addEventListener('click', () => {
      const open = $('mobileMenu').classList.toggle('open');
      $('hamburgerBtn').setAttribute('aria-expanded', String(open));
    });
    $('mobileMenu').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      $('mobileMenu').classList.remove('open');
      if (btn.dataset.action === 'store') switchView('storefront');
      if (btn.dataset.action === 'farmers') {
        switchView('storefront');
        setTimeout(() => $('farmersSection').scrollIntoView({ behavior: 'smooth' }), 100);
      }
      if (btn.dataset.action === 'track') openTrackingModal();
    });
    $('mobileAuthBtn').addEventListener('click', () => {
      $('mobileMenu').classList.remove('open');
      if (getCurrentUser()) logoutUser();
      else openAuthModal('login', 'buyer');
    });
    $('mobileDashBtn').addEventListener('click', () => {
      $('mobileMenu').classList.remove('open');
      const u = getCurrentUser();
      if (u) switchView(u.role);
    });

    // Top Nav links & Hero CTAs
    $('navStoreBtn').addEventListener('click', () => switchView('storefront'));
    $('brandLogo').addEventListener('click', (e) => {
      e.preventDefault();
      switchView('storefront');
    });
    $('navFarmersBtn').addEventListener('click', () => {
      switchView('storefront');
      setTimeout(() => $('farmersSection').scrollIntoView({ behavior: 'smooth' }), 80);
    });
    $('navTrackBtn').addEventListener('click', () => openTrackingModal());
    $('heroTrackOrderBtn').addEventListener('click', () => openTrackingModal());
    $('footerTrackBtn').addEventListener('click', () => openTrackingModal());
    $('heroBecomeSellerBtn').addEventListener('click', () => {
      const u = getCurrentUser();
      if (u && u.role === 'seller') switchView('seller');
      else openAuthModal('register', 'seller');
    });
    $('registerFarmerCta').addEventListener('click', () => openAuthModal('register', 'seller'));

    // Back to store & logout buttons across dashboards
    document.querySelectorAll('[data-action="back-to-store"]').forEach((b) =>
      b.addEventListener('click', () => switchView('storefront'))
    );
    document.querySelectorAll('.logout-trigger').forEach((b) => b.addEventListener('click', logoutUser));

    // Filters & Sorting
    $('organicOnlyFilter').addEventListener('change', (e) => {
      ui.organicOnly = e.target.checked;
      ui.page = 1;
      renderCatalog();
    });
    $('originFilter').addEventListener('change', (e) => {
      ui.origin = e.target.value;
      ui.page = 1;
      renderCatalog();
    });
    $('maxPriceFilter').addEventListener('input', (e) => {
      ui.maxPrice = Number(e.target.value);
      ui.page = 1;
      renderCatalog();
    });
    $('sortSelect').addEventListener('change', (e) => {
      ui.sortBy = e.target.value;
      ui.page = 1;
      renderCatalog();
    });

    const resetAllFilters = () => {
      ui.category = 'All';
      ui.search = '';
      ui.organicOnly = false;
      ui.origin = 'all';
      ui.maxPrice = 3000;
      ui.sortBy = 'featured';
      ui.page = 1;
      $('globalSearchInput').value = '';
      $('organicOnlyFilter').checked = false;
      $('originFilter').value = 'all';
      $('maxPriceFilter').value = '3000';
      $('sortSelect').value = 'featured';
      renderCategoryVisualCards();
      renderCategoryPills();
      renderCatalog();
    };
    $('resetFiltersBtn').addEventListener('click', resetAllFilters);
    $('clearAllSearchBtn').addEventListener('click', resetAllFilters);

    // Cart Drawer
    $('openCartBtn').addEventListener('click', openCartDrawer);
    $('mobileCartBtn').addEventListener('click', openCartDrawer);
    $('closeCartBtn').addEventListener('click', closeCartDrawer);
    $('cartBackdrop').addEventListener('click', closeCartDrawer);
    $('proceedCheckoutBtn').addEventListener('click', () => {
      ui.checkoutItems = null;
      openCheckoutModal();
    });
    $('applyCouponBtn').addEventListener('click', () => {
      const code = $('couponInput').value.trim().toUpperCase();
      if (code === 'FRESH10' || code === 'FARM20') {
        state.couponCode = code;
        $('couponFeedback').style.color = 'var(--forest-700)';
        $('couponFeedback').textContent = `✓ Coupon ${code} applied!`;
      } else {
        state.couponCode = null;
        $('couponFeedback').style.color = 'var(--danger)';
        $('couponFeedback').textContent = 'Invalid code. Try FRESH10 or FARM20.';
      }
      saveState();
      renderCartDrawer();
    });

    // Auth Modal events
    $('authModeLoginBtn').addEventListener('click', () => {
      ui.authMode = 'login';
      syncAuthModalUI();
    });
    $('authModeRegisterBtn').addEventListener('click', () => {
      ui.authMode = 'register';
      syncAuthModalUI();
    });
    $('authRoleSelector').addEventListener('click', (e) => {
      const btn = e.target.closest('.role-option');
      if (!btn) return;
      ui.authRole = btn.dataset.role;
      $('loginEmail').value = '';
      $('loginPassword').value = '';
      syncAuthModalUI();
    });
    $('loginEmail').addEventListener('input', syncDemoButtonState);
    $('loginPassword').addEventListener('input', syncDemoButtonState);
    document.querySelectorAll('[data-demo-role]').forEach((btn) =>
      btn.addEventListener('click', () => loginWithDemo(btn.dataset.demoRole))
    );

    $('loginForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = $('loginEmail').value.trim().toLowerCase();
      const pass = $('loginPassword').value;
      const found = state.users.find((u) => u.email.toLowerCase() === email && u.password === pass);
      if (!found) {
        showToast('Invalid email or password. Try the Demo button below!');
        return;
      }
      if (found.status === 'suspended') {
        showToast('This account has been suspended by Admin.');
        return;
      }
      if (found.role !== ui.authRole && found.role !== 'admin') {
        const expectedName =
          found.role === 'seller' ? 'Seller / Farmer' : found.role === 'delivery' ? 'Delivery Partner' : 'Buyer';
        showToast(`This account is a ${expectedName} account. Please open ${expectedName} Login!`);
        return;
      }
      setCurrentUserId(found.id);
      saveState();
      closeModal('authModal');
      showToast(`Welcome back, ${found.name}!`);
      switchView(found.role);
    });

    $('registerForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = $('regEmail').value.trim().toLowerCase();
      if (state.users.some((u) => u.email.toLowerCase() === email)) {
        showToast('An account with this email already exists.');
        return;
      }
      const newUser = {
        id: `${ui.authRole[0]}${Date.now()}`,
        role: ui.authRole,
        name: $('regName').value.trim(),
        phone: $('regPhone').value.trim(),
        email,
        password: $('regPassword').value,
        location: ui.authRole === 'delivery' ? $('regDeliveryZone').value.trim() || $('regLocation').value.trim() : $('regLocation').value.trim(),
        address: $('regAddress').value.trim() || $('regLocation').value.trim(),
        farmName: ui.authRole === 'seller' ? $('regFarmName').value.trim() || `${$('regName').value.trim()}'s Farm` : undefined,
        specialty: ui.authRole === 'seller' ? $('regCrops').value.trim() || 'Fresh Seasonal Harvests' : undefined,
        vehicle: ui.authRole === 'delivery' ? $('regVehicle').value.trim() || 'Cold-Chain Delivery Van' : undefined,
        onDuty: ui.authRole === 'delivery' ? true : undefined,
        status: ui.authRole === 'seller' ? 'verified' : 'active'
      };
      state.users.push(newUser);
      setCurrentUserId(newUser.id);
      saveState();
      closeModal('authModal');
      showToast(`Account created! Welcome to Crop 2Market, ${newUser.name}.`);
      switchView(newUser.role);
    });

    // Checkout Payment Method Tabs
    $('paymentMethodTabs').addEventListener('change', (e) => {
      const val = e.target.value;
      document.querySelectorAll('.pay-option').forEach((lbl) => lbl.classList.remove('active'));
      e.target.closest('.pay-option').classList.add('active');
      $('payPanelUpi').classList.toggle('hidden', val !== 'upi');
      $('payPanelCard').classList.toggle('hidden', val !== 'card');
      $('payPanelNetbanking').classList.toggle('hidden', val !== 'netbanking');
      $('payPanelCod').classList.toggle('hidden', val !== 'cod');
    });
    $('cardNumber').addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim();
    });
    $('checkoutForm').addEventListener('submit', processCheckoutSubmission);

    // Tracking Modal Controls
    $('mapModeSwitch').addEventListener('click', (e) => {
      const modeBtn = e.target.closest('[data-map-mode]');
      if (!modeBtn) return;
      ui.mapMode = modeBtn.dataset.mapMode === 'world' ? 'world' : 'india';
      renderTrackingView(false);
    });
    $('toggleMapStyleBtn').addEventListener('click', () => {
      if (typeof L === 'undefined') {
        ui.mapRenderer = 'vector';
        showToast('Showing offline Vector Map (street tiles require internet).');
      } else {
        ui.mapRenderer = ui.mapRenderer === 'leaflet' ? 'vector' : 'leaflet';
      }
      renderTrackingView(false);
    });
    $('toggleLiveGpsBtn').addEventListener('click', () => {
      ui.liveGpsEnabled = !ui.liveGpsEnabled;
      renderTrackingView(false);
      if (ui.liveGpsEnabled) startLiveTrackingTicker();
      else stopLiveTrackingTicker();
    });
    $('trackOrderSearchForm').addEventListener('submit', (e) => {
      e.preventDefault();
      ui.trackingOrderId = $('trackOrderIdInput').value.trim();
      ui.liveProgressOffset = 0;
      renderTrackingView(false);
    });
    $('mapZoomInBtn').addEventListener('click', () => {
      if (typeof L !== 'undefined' && ui.mapRenderer === 'leaflet' && leafletMapInstance) {
        leafletMapInstance.zoomIn();
      } else {
        ui.mapZoom = Math.min(1.75, +(ui.mapZoom + 0.2).toFixed(2));
        $('orderTrackingSvg').style.transform = `scale(${ui.mapZoom})`;
      }
    });
    $('mapZoomOutBtn').addEventListener('click', () => {
      if (typeof L !== 'undefined' && ui.mapRenderer === 'leaflet' && leafletMapInstance) {
        leafletMapInstance.zoomOut();
      } else {
        ui.mapZoom = Math.max(0.85, +(ui.mapZoom - 0.2).toFixed(2));
        $('orderTrackingSvg').style.transform = `scale(${ui.mapZoom})`;
      }
    });
    $('mapResetBtn').addEventListener('click', () => {
      ui.mapZoom = 1;
      $('orderTrackingSvg').style.transform = 'scale(1)';
      renderTrackingView(false);
    });
    $('simulateStepBtn').addEventListener('click', () => {
      const order = state.orders.find((o) => o.id === ui.trackingOrderId);
      if (order && order.stage < 4) {
        order.stage += 1;
        ui.liveProgressOffset = 0;
        syncAllDashboards();
        renderTrackingView(false);
        showToast(`Order ${order.id} updated: ${ORDER_STAGES[order.stage].label}`);
      }
    });

    // Dashboard Tabs
    setupDashTabs('buyerTabs');
    setupDashTabs('sellerTabs');
    setupDashTabs('deliveryTabs');
    setupDashTabs('adminTabs');

    // Buyer Dashboard Controls
    $('buyerOpenCartBtn').addEventListener('click', openCartDrawer);
    $('buyerShopSearch').addEventListener('input', renderBuyerDashboard);
    $('buyerShopCategoryFilter').addEventListener('change', renderBuyerDashboard);
    $('buyerShopSort').addEventListener('change', renderBuyerDashboard);
    $('buyerOrderStatusFilter').addEventListener('change', renderBuyerDashboard);

    // Buyer Profile Save
    $('buyerProfileForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const user = getCurrentUser();
      if (!user) return;
      user.name = $('buyerProfName').value.trim();
      user.phone = $('buyerProfPhone').value.trim();
      user.location = $('buyerProfCity').value.trim();
      user.address = $('buyerProfAddress').value.trim();
      saveState();
      updateNavUI();
      renderBuyerDashboard();
      showToast('Buyer profile updated!');
    });

    // Seller Add / Edit Product
    $('sellerAddProductForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const user = getCurrentUser();
      if (!user || user.role !== 'seller') return;

      const editId = $('editProductId').value;
      const category = $('prodCategory').value;
      const price = Number($('prodPrice').value);
      const origPrice = Number($('prodOriginalPrice').value) || Math.round(price * 1.2);

      const artByCategory = {
        Fruits: ['mango', ['#E65100', '#FFB300', '#2E7D32', '#FFF8E1', '#FFE0B2']],
        Vegetables: ['leafy', ['#1B5E20', '#43A047', '#66BB6A', '#E8F5E9', '#C8E6C9']],
        Grains: ['grain', ['#D4A373', '#E9C46A', '#606C38', '#FFF8E1', '#FAEDCD']],
        Pulses: ['pulse', ['#E65100', '#FFB300', '#F57F17', '#FFF8E1', '#FFE0B2']],
        Spices: ['spice_pods', ['#B71C1C', '#E53935', '#2E7D32', '#FFEBEE', '#FFF8E1']],
        'Dry Fruits': ['nuts', ['#6D4C41', '#A1887F', '#5D4037', '#EFEBE9', '#FAEDCD']],
        'Dairy & Honey': ['honey_jar', ['#F57F17', '#FFCA28', '#1B4332', '#FFFDE7', '#FFF8E1']],
        'Oils & Seeds': ['oil_bottle', ['#33691E', '#9CCC65', '#1B5E20', '#F1F8E9', '#DCEDC8']]
      };
      const [artType, colors] = artByCategory[category] || ['fruit', ['#2E7D32', '#66BB6A', '#F59E0B', '#E8F5E9', '#FFF8E1']];

      if (editId) {
        const target = state.products.find((p) => p.id === editId && p.farmerId === user.id);
        if (target) {
          target.name = $('prodName').value.trim();
          target.category = category;
          target.price = price;
          target.originalPrice = origPrice;
          target.unit = $('prodUnit').value.trim();
          target.stock = Number($('prodStock').value);
          target.origin = $('prodOrigin').value.trim();
          target.harvestDate = $('prodHarvestDate').value.trim() || 'Harvested Today';
          target.description = $('prodDescription').value.trim();
          target.isOrganic = $('prodOrganic').checked;
          showToast('Product updated successfully!');
        }
      } else {
        const newProd = {
          id: `prod-${Date.now()}`,
          name: $('prodName').value.trim(),
          category,
          price,
          originalPrice: origPrice,
          unit: $('prodUnit').value.trim(),
          stock: Number($('prodStock').value),
          rating: 5.0,
          reviewsCount: 1,
          origin: $('prodOrigin').value.trim(),
          farmerId: user.id,
          farmerName: `${user.farmName || user.name} (${user.name})`,
          isOrganic: $('prodOrganic').checked,
          harvestDate: $('prodHarvestDate').value.trim() || 'Harvested Today',
          artType,
          colors,
          description: $('prodDescription').value.trim(),
          reviews: []
        };
        state.products.unshift(newProd);
        fetchCommonsFallbackPhoto(newProd);
        showToast(`${newProd.name} published live to Crop 2Market!`);
      }

      $('sellerAddProductForm').reset();
      $('editProductId').value = '';
      $('sellerFormTitle').textContent = 'Add Fresh Farm Produce';
      $('sellerSubmitProductBtn').textContent = 'Publish Product to Marketplace';
      $('sellerCancelEditBtn').classList.add('hidden');
      saveState();
      renderStorefront();
      renderSellerDashboard();
      document.querySelector('#sellerTabs [data-tab="seller-products"]').click();
    });

    $('sellerCancelEditBtn').addEventListener('click', () => {
      $('sellerAddProductForm').reset();
      $('editProductId').value = '';
      $('sellerFormTitle').textContent = 'Add Fresh Farm Produce';
      $('sellerSubmitProductBtn').textContent = 'Publish Product to Marketplace';
      $('sellerCancelEditBtn').classList.add('hidden');
    });

    $('sellerQuickAddBtn').addEventListener('click', () => {
      $('sellerCancelEditBtn').click();
      document.querySelector('#sellerTabs [data-tab="seller-add"]').click();
    });
    $('sellerOrderStatusFilter').addEventListener('change', renderSellerDashboard);
    $('sellerCategoryFilter').addEventListener('change', renderSellerDashboard);
    $('sellerProductSearch').addEventListener('input', renderSellerDashboard);

    $('sellerProfileForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const user = getCurrentUser();
      if (!user) return;
      user.name = $('sellerProfName').value.trim();
      user.farmName = $('sellerProfFarmName').value.trim();
      user.location = $('sellerProfLocation').value.trim();
      user.phone = $('sellerProfPhone').value.trim();
      user.specialty = $('sellerProfSpecialty').value.trim();
      saveState();
      renderFarmersSection();
      renderSellerDashboard();
      showToast('Farm profile updated!');
    });

    // Delivery Partner controls
    $('deliveryToggleStatusBtn').addEventListener('click', () => {
      const user = getCurrentUser();
      if (!user || user.role !== 'delivery') return;
      user.onDuty = user.onDuty === false;
      saveState();
      renderDeliveryDashboard();
      showToast(user.onDuty ? 'You are now On Duty for pickups!' : 'Status set to Off Duty.');
    });
    $('deliveryAssignedFilter').addEventListener('change', renderDeliveryDashboard);
    $('deliveryProfileForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const user = getCurrentUser();
      if (!user || user.role !== 'delivery') return;
      user.name = $('delProfName').value.trim();
      user.phone = $('delProfPhone').value.trim();
      user.vehicle = $('delProfVehicle').value.trim();
      user.location = $('delProfZone').value.trim();
      saveState();
      updateNavUI();
      renderDeliveryDashboard();
      showToast('Delivery partner profile updated!');
    });

    // Admin controls
    $('adminUserRoleFilter').addEventListener('change', renderAdminDashboard);
    $('adminProductSearch').addEventListener('input', renderAdminDashboard);
    $('resetDemoDataBtn').addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      state = loadState();
      const admin = state.users.find((u) => u.role === 'admin');
      setCurrentUserId(admin.id);
      saveState();
      renderStorefront();
      renderAdminDashboard();
      showToast('Demo marketplace reset to fresh 128-product state.');
    });

    // Modal close buttons & backdrop click
    document.querySelectorAll('[data-close-modal]').forEach((btn) =>
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal))
    );
    document.querySelectorAll('.modal-overlay').forEach((overlay) =>
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal(overlay.id);
      })
    );

    // Delegated Global Click Handler for Dynamic Cards & Tables
    document.addEventListener('click', (e) => {
      const openAuthBtn = e.target.closest('[data-open-auth]');
      if (openAuthBtn) {
        if ($('mobileMenu')) $('mobileMenu').classList.remove('open');
        openAuthModal('login', openAuthBtn.dataset.openAuth || 'buyer');
        return;
      }

      const catEl = e.target.closest('[data-select-category], [data-footer-cat]');
      if (catEl) {
        ui.category = catEl.dataset.selectCategory || catEl.dataset.footerCat;
        ui.page = 1;
        if (ui.activeView !== 'storefront') switchView('storefront');
        renderCategoryVisualCards();
        renderCategoryPills();
        renderCatalog();
        $('catalogSection').scrollIntoView({ behavior: 'smooth' });
        return;
      }

      const pageBtn = e.target.closest('[data-page]');
      if (pageBtn && !pageBtn.disabled) {
        ui.page = Number(pageBtn.dataset.page);
        renderCatalog();
        $('catalogSection').scrollIntoView({ behavior: 'smooth' });
        return;
      }

      const wishBtn = e.target.closest('[data-toggle-wish]');
      if (wishBtn) {
        e.stopPropagation();
        const pid = wishBtn.dataset.toggleWish;
        const userWish = getWishlist();
        const idx = userWish.indexOf(pid);
        if (idx >= 0) {
          userWish.splice(idx, 1);
          showToast('Removed from saved produce.');
        } else {
          userWish.push(pid);
          showToast('Saved to wishlist ❤️');
        }
        syncAllDashboards();
        return;
      }

      const addCartBtn = e.target.closest('[data-add-cart]');
      if (addCartBtn) {
        addToCart(addCartBtn.dataset.addCart, 1);
        return;
      }

      const buyNowBtn = e.target.closest('[data-buy-now]');
      if (buyNowBtn) {
        startBuyNow(buyNowBtn.dataset.buyNow, 1);
        return;
      }

      const openProd = e.target.closest('[data-open-product]');
      if (openProd) {
        openProductModal(openProd.dataset.openProduct);
        return;
      }

      const openProdFarmer = e.target.closest('[data-open-product-from-farmer]');
      if (openProdFarmer) {
        closeModal('farmerModal');
        openProductModal(openProdFarmer.dataset.openProductFromFarmer);
        return;
      }

      const openFarmer = e.target.closest('[data-open-farmer]');
      if (openFarmer) {
        openFarmerModal(openFarmer.dataset.openFarmer);
        return;
      }

      // Cart Drawer actions
      const inc = e.target.closest('[data-cart-inc]');
      if (inc) {
        const item = state.cart.find((c) => c.productId === inc.dataset.cartInc);
        const prod = state.products.find((p) => p.id === inc.dataset.cartInc);
        if (item && prod && item.qty < prod.stock) {
          item.qty++;
          saveState();
          updateNavUI();
          renderCartDrawer();
        }
        return;
      }

      const dec = e.target.closest('[data-cart-dec]');
      if (dec) {
        const idx = state.cart.findIndex((c) => c.productId === dec.dataset.cartDec);
        if (idx >= 0) {
          if (state.cart[idx].qty > 1) state.cart[idx].qty--;
          else state.cart.splice(idx, 1);
          saveState();
          updateNavUI();
          renderCartDrawer();
        }
        return;
      }

      const rm = e.target.closest('[data-cart-rm]');
      if (rm) {
        state.cart = state.cart.filter((c) => c.productId !== rm.dataset.cartRm);
        saveState();
        updateNavUI();
        renderCartDrawer();
        return;
      }

      // Tracking modal quick pills & dashboard track buttons
      const trackBtn = e.target.closest('[data-track-order], [data-track-id]');
      if (trackBtn) {
        const oid = trackBtn.dataset.trackOrder || trackBtn.dataset.trackId;
        openTrackingModal(oid);
        return;
      }

      // Buyer Reorder & Cancel Order
      const reorderBtn = e.target.closest('[data-reorder]');
      if (reorderBtn) {
        const order = state.orders.find((o) => o.id === reorderBtn.dataset.reorder);
        if (order) {
          let addedCount = 0;
          order.items.forEach((item) => {
            const prod = state.products.find((p) => p.id === item.productId);
            if (prod && prod.stock > 0) {
              const existing = state.cart.find((c) => c.productId === prod.id);
              if (existing) existing.qty = Math.min(prod.stock, existing.qty + item.qty);
              else state.cart.push({ productId: prod.id, qty: Math.min(prod.stock, item.qty) });
              addedCount++;
            }
          });
          if (addedCount > 0) {
            saveState();
            updateNavUI();
            openCartDrawer();
            showToast(`Added ${addedCount} item(s) from ${order.id} to your basket!`);
          } else {
            showToast('Items from this order are currently out of stock.');
          }
        }
        return;
      }

      const cancelOrderBtn = e.target.closest('[data-cancel-order]');
      if (cancelOrderBtn) {
        const idx = state.orders.findIndex((o) => o.id === cancelOrderBtn.dataset.cancelOrder);
        if (idx >= 0) {
          const ord = state.orders[idx];
          if (ord.stage > 0) {
            showToast('Orders already packed or in transit cannot be cancelled.');
            return;
          }
          ord.items.forEach((item) => {
            const prod = state.products.find((p) => p.id === item.productId);
            if (prod) prod.stock += item.qty;
          });
          state.orders.splice(idx, 1);
          syncAllDashboards();
          showToast(`Order ${ord.id} cancelled & stock restored.`);
        }
        return;
      }

      // Advance order status (Seller / Delivery / Admin)
      const advBtn = e.target.closest('[data-advance-order]');
      if (advBtn) {
        const order = state.orders.find((o) => o.id === advBtn.dataset.advanceOrder);
        if (order && order.stage < 4) {
          order.stage += 1;
          const actor = getCurrentUser();
          if (actor && actor.role === 'delivery') {
            order.driverId = actor.id;
            order.driver = { name: actor.name, phone: actor.phone, vehicle: actor.vehicle || 'C2M Cold-Chain Van' };
          }
          syncAllDashboards();
          showToast(`Order ${order.id} advanced to "${ORDER_STAGES[order.stage].label}"`);
        }
        return;
      }

      // Delivery Partner direct Mark Delivered action
      const deliveredBtn = e.target.closest('[data-mark-delivered]');
      if (deliveredBtn) {
        const order = state.orders.find((o) => o.id === deliveredBtn.dataset.markDelivered);
        if (order && order.stage < 4) {
          order.stage = 4;
          const actor = getCurrentUser();
          if (actor && actor.role === 'delivery') {
            order.driverId = actor.id;
            order.driver = { name: actor.name, phone: actor.phone, vehicle: actor.vehicle || 'C2M Cold-Chain Van' };
          }
          syncAllDashboards();
          showToast(`Order ${order.id} marked as Delivered ✅ Buyer, Seller & Delivery stats updated!`);
        }
        return;
      }

      // Claim open pickup (Delivery Partner)
      const claimBtn = e.target.closest('[data-claim-delivery]');
      if (claimBtn) {
        const actor = getCurrentUser();
        const order = state.orders.find((o) => o.id === claimBtn.dataset.claimDelivery);
        if (actor && actor.role === 'delivery' && order) {
          order.driverId = actor.id;
          order.driver = { name: actor.name, phone: actor.phone, vehicle: actor.vehicle || 'C2M Cold-Chain Van' };
          if (order.stage === 0) order.stage = 1;
          syncAllDashboards();
          showToast(`Order ${order.id} assigned to you for delivery!`);
        }
        return;
      }

      // Seller quick stock +/- adjustment
      const stockAdjBtn = e.target.closest('[data-seller-stock-adj]');
      if (stockAdjBtn) {
        const prod = state.products.find((p) => p.id === stockAdjBtn.dataset.sellerStockAdj);
        const delta = Number(stockAdjBtn.dataset.delta || 0);
        if (prod && delta) {
          prod.stock = Math.max(0, prod.stock + delta);
          saveState();
          renderStorefront();
          renderSellerDashboard();
          showToast(`Updated ${prod.name} stock to ${prod.stock}.`);
        }
        return;
      }

      // Seller edit / delete product
      const sEdit = e.target.closest('[data-seller-edit]');
      if (sEdit) {
        const p = state.products.find((prod) => prod.id === sEdit.dataset.sellerEdit);
        if (!p) return;
        $('editProductId').value = p.id;
        $('prodName').value = p.name;
        $('prodCategory').value = p.category;
        $('prodPrice').value = p.price;
        $('prodOriginalPrice').value = p.originalPrice;
        $('prodUnit').value = p.unit;
        $('prodStock').value = p.stock;
        $('prodOrigin').value = p.origin;
        $('prodHarvestDate').value = p.harvestDate;
        $('prodDescription').value = p.description;
        $('prodOrganic').checked = p.isOrganic;
        $('sellerFormTitle').textContent = `Edit Product: ${p.name}`;
        $('sellerSubmitProductBtn').textContent = 'Save Product Changes';
        $('sellerCancelEditBtn').classList.remove('hidden');
        document.querySelector('#sellerTabs [data-tab="seller-add"]').click();
        return;
      }

      const sDel = e.target.closest('[data-seller-del]');
      if (sDel) {
        state.products = state.products.filter((p) => p.id !== sDel.dataset.sellerDel);
        saveState();
        renderStorefront();
        renderSellerDashboard();
        showToast('Product removed from marketplace.');
        return;
      }

      // Admin toggle user status / delete product
      const admUser = e.target.closest('[data-admin-toggle-user]');
      if (admUser) {
        const target = state.users.find((u) => u.id === admUser.dataset.adminToggleUser);
        if (target) {
          if (target.role === 'seller') {
            target.status = target.status === 'verified' ? 'suspended' : 'verified';
          } else {
            target.status = target.status === 'suspended' ? 'active' : 'suspended';
          }
          saveState();
          renderFarmersSection();
          renderAdminDashboard();
          showToast(`Updated ${target.name} status to ${target.status}.`);
        }
        return;
      }

      const admDelProd = e.target.closest('[data-admin-del-prod]');
      if (admDelProd) {
        state.products = state.products.filter((p) => p.id !== admDelProd.dataset.adminDelProd);
        saveState();
        renderStorefront();
        renderAdminDashboard();
        showToast('Listing removed by Admin.');
      }
    });
  }

  /* ========================================================================
     BOOT APPLICATION
     ======================================================================== */
  function init() {
    document.addEventListener(
      'error',
      (e) => {
        const img = e.target;
        if (img && img.tagName === 'IMG' && img.dataset.prodImg && !img.dataset.fallbackApplied) {
          img.dataset.fallbackApplied = '1';
          const prod = state.products.find((p) => p.id === img.dataset.prodImg);
          if (prod) {
            delete photoCache[prod.id];
            img.src = getProductArtworkFallback(prod);
          }
        }
      },
      true
    );

    updateNavUI();
    applyLanguage();
    renderStorefront();
    bindEvents();
    const initialTabUser = getCurrentUser();
    if (initialTabUser) {
      switchView(initialTabUser.role);
    }
    if (typeof window.addEventListener === 'function') {
      window.addEventListener('storage', (e) => {
        if (e.key === STORAGE_KEY) {
          state = loadState();
          syncAllDashboards(true);
          if (!$('trackingModal').classList.contains('hidden')) {
            renderTrackingView();
          }
        }
      });
    }
    hydrateHeroBackground();
    hydrateRealProductPhotos();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
