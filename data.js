/* Clipper — demo data. Sample shops and prices, not a real business. */
const SHOPS = [
  {
    id: 1, name: 'قصّة شوب', area: 'الدقي', address: '٥٦ شارع التحرير، الدور الأول، الدقي',
    rating: 4.9, reviewsCount: 214, priceFrom: 120, open: true, hours: '١٠:٠٠ ص — ١١:٠٠ م',
    img: 'clip-shop1.webp', tags: ['حديث', 'حجز أونلاين', 'واي فاي'],
    about: 'باربر شوب هادي في قلب الدقي، شغل نضيف وميعاد محترم. بنشتغل بالحجز بس، فمفيش انتظار.',
    phone: '201063705088',
    services: [
      { id: 's1', name: 'قصة شعر', dur: 45, price: 120, note: 'استشارة + غسيل + تصفيف' },
      { id: 's2', name: 'حلاقة دقن', dur: 25, price: 70, note: 'موس + كمادات ساخنة' },
      { id: 's3', name: 'قصة + دقن', dur: 65, price: 170, note: 'الأكثر طلباً' },
      { id: 's4', name: 'تشذيب حواجب', dur: 10, price: 40, note: '' },
      { id: 's5', name: 'ماسك وترطيب', dur: 25, price: 90, note: 'ماسك طين + سيروم' },
      { id: 's6', name: 'صبغة شعر', dur: 90, price: 280, note: 'ألوان خالية من الأمونيا' }
    ],
    barbers: [
      { id: 'b1', name: 'أحمد سيد', role: 'ماستر باربر', rating: 4.9 },
      { id: 'b2', name: 'مصطفى كامل', role: 'باربر', rating: 4.7 },
      { id: 'b3', name: 'كريم فتحي', role: 'فيد + بيرد', rating: 4.8 }
    ],
    reviews: [
      { who: 'محمود ع.', when: 'قبل ٣ أيام', stars: 5, text: 'أحسن قصة جبتها من سنين. الميعاد بالظبط زي ما اتحدد، ومفيش قعدة مستني.' },
      { who: 'حسام ر.', when: 'قبل أسبوع', stars: 5, text: 'النضافة والمكان حلوين جداً، والسعر مناسب للشغل اللي بيتعمل.' },
      { who: 'طارق م.', when: 'قبل أسبوعين', stars: 4, text: 'شغل ممتاز، بس ياريت يفتحوا بدري شوية الصبح.' }
    ]
  },
  {
    id: 2, name: 'ذا باربر لاونج', area: 'المهندسين', address: '١٢ شارع جامعة الدول العربية، المهندسين',
    rating: 4.7, reviewsCount: 168, priceFrom: 100, open: true, hours: '١١:٠٠ ص — ١٢:٠٠ ص',
    img: 'clip-shop3.webp', tags: ['فاخر', 'قهوة', 'حجز أونلاين'],
    about: 'لاونج حلاقة بمزاج مختلف: إضاءة هادية، قهوة على حسابنا، وحلاق واحد معاك من أول ما تدخل لآخر ما تطلع.',
    phone: '201063705088',
    services: [
      { id: 's1', name: 'قصة شعر', dur: 50, price: 150, note: 'استشارة + غسيل + تصفيف' },
      { id: 's2', name: 'حلاقة دقن', dur: 30, price: 90, note: 'موس + زيوت' },
      { id: 's3', name: 'قصة + دقن', dur: 75, price: 210, note: 'الباقة الكاملة' },
      { id: 's4', name: 'تنظيف بشرة', dur: 35, price: 160, note: 'تنظيف عميق + ماسك' },
      { id: 's5', name: 'صبغة شعر', dur: 90, price: 320, note: '' }
    ],
    barbers: [
      { id: 'b1', name: 'عمر الشريف', role: 'ماستر باربر', rating: 4.9 },
      { id: 'b2', name: 'زياد حسن', role: 'باربر', rating: 4.6 }
    ],
    reviews: [
      { who: 'أمير ط.', when: 'قبل ٥ أيام', stars: 5, text: 'المكان تحفة والقهوة حلوة. غالي شوية بس يستاهل.' },
      { who: 'شريف ن.', when: 'قبل ٩ أيام', stars: 4, text: 'شغل نضيف جداً، الحجز من الموبايل وفر عليّ وقت كبير.' }
    ]
  },
  {
    id: 3, name: 'صالون النخبة', area: '٦ أكتوبر', address: 'مول العرب، الدور الأرضي، ٦ أكتوبر',
    rating: 4.6, reviewsCount: 302, priceFrom: 80, open: true, hours: '١٠:٠٠ ص — ١٠:٣٠ م',
    img: 'clip-shop2.webp', tags: ['عائلي', 'أطفال', 'باركنج'],
    about: 'صالون كبير وفيه باربر لكل مود: كلاسيك، فيد، وأطفال. باركنج مجاني للمول.',
    phone: '201063705088',
    services: [
      { id: 's1', name: 'قصة شعر', dur: 40, price: 100, note: '' },
      { id: 's2', name: 'حلاقة دقن', dur: 20, price: 60, note: '' },
      { id: 's3', name: 'قصة + دقن', dur: 55, price: 140, note: '' },
      { id: 's4', name: 'قصة أطفال', dur: 30, price: 80, note: 'لحد ١٢ سنة' },
      { id: 's5', name: 'تشذيب حواجب', dur: 10, price: 35, note: '' }
    ],
    barbers: [
      { id: 'b1', name: 'هاني رجب', role: 'كلاسيك', rating: 4.7 },
      { id: 'b2', name: 'سيد عبد الله', role: 'فيد', rating: 4.5 },
      { id: 'b3', name: 'يوسف علي', role: 'أطفال', rating: 4.8 }
    ],
    reviews: [
      { who: 'وليد ح.', when: 'قبل يومين', stars: 5, text: 'جبت ابني معايا، اتعملوله قصة وهو مبسوط. المكان نضيف.' },
      { who: 'إسلام ص.', when: 'قبل ١٠ أيام', stars: 4, text: 'زحمة شوية بس لو حجزت ميعاد بتخلص على طول.' }
    ]
  },
  {
    id: 4, name: 'حلاق الحتة', area: 'فيصل', address: 'شارع الملك فيصل، فوق الصيدلية، فيصل',
    rating: 4.4, reviewsCount: 96, priceFrom: 50, open: true, hours: '٩:٠٠ ص — ١١:٠٠ م',
    img: 'clip-shop4.webp', tags: ['اقتصادي', 'بدون حجز مسبق'],
    about: 'حلاق الحتة اللي كلنا عارفينه: سعر على القد، شغل مضمون، وكلام سياسة مجاناً.',
    phone: '201063705088',
    services: [
      { id: 's1', name: 'قصة شعر', dur: 30, price: 60, note: '' },
      { id: 's2', name: 'حلاقة دقن', dur: 15, price: 40, note: '' },
      { id: 's3', name: 'قصة + دقن', dur: 45, price: 90, note: '' },
      { id: 's4', name: 'قصة أطفال', dur: 25, price: 50, note: '' }
    ],
    barbers: [
      { id: 'b1', name: 'عم صابر', role: 'ماستر باربر', rating: 4.6 },
      { id: 'b2', name: 'حسن صابر', role: 'باربر', rating: 4.3 }
    ],
    reviews: [
      { who: 'أيمن ك.', when: 'قبل ٤ أيام', stars: 4, text: 'سعر ممتاز وشغل نضيف. المكان بسيط بس النتيجة حلوة.' }
    ]
  },
  {
    id: 5, name: 'كليبر روم', area: 'مدينة نصر', address: 'عباس العقاد، أمام محطة المترو، مدينة نصر',
    rating: 4.8, reviewsCount: 147, priceFrom: 110, open: false, hours: '١٠:٠٠ ص — ١٠:٠٠ م',
    img: 'clip-shop5.webp', tags: ['حديث', 'حجز أونلاين', 'مواعيد دقيقة'],
    about: 'استوديو حلاقة صغير وفيه ٣ كراسي بس، عشان كده كل ميعاد بيتحسب بالدقيقة.',
    phone: '201063705088',
    services: [
      { id: 's1', name: 'قصة شعر', dur: 45, price: 130, note: '' },
      { id: 's2', name: 'قصة + دقن', dur: 65, price: 180, note: '' },
      { id: 's3', name: 'حلاقة دقن', dur: 25, price: 75, note: '' },
      { id: 's4', name: 'ماسك وترطيب', dur: 25, price: 95, note: '' }
    ],
    barbers: [
      { id: 'b1', name: 'محمد علاء', role: 'ماستر باربر', rating: 4.9 },
      { id: 'b2', name: 'أندرو مجدي', role: 'فيد', rating: 4.7 }
    ],
    reviews: [
      { who: 'خالد ج.', when: 'قبل ٦ أيام', stars: 5, text: 'أدق ميعاد حجزته في حياتي. دخلت ٣:٠٠ بالظبط.' }
    ]
  }
];

/* Slots: 10:00 → 21:30 every 30 min, some already booked (deterministic per shop/day) */
const SLOT_START = 10 * 60;
const SLOT_END = 21 * 60 + 30;

function slotsFor(shopId, dayOffset) {
  const out = [];
  const seedBase = shopId * 37 + dayOffset * 11;
  let i = 0;
  for (let m = SLOT_START; m <= SLOT_END; m += 30) {
    const taken = ((seedBase + i * 7) % 5 === 0) || ((seedBase + i * 3) % 7 === 0);
    out.push({ min: m, label: fmtTime(m), taken });
    i++;
  }
  return out;
}

function fmtTime(min) {
  let h = Math.floor(min / 60);
  const mm = min % 60;
  const suffix = h >= 12 ? 'م' : 'ص';
  let h12 = h % 12;
  if (h12 === 0) h12 = 12;
  return h12 + ':' + String(mm).padStart(2, '0') + ' ' + suffix;
}

function nextSlot(shop) {
  if (!shop.open) return null;
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const list = slotsFor(shop.id, 0);
  const free = list.filter(s => !s.taken && s.min > nowMin + 30);
  if (!free.length) return null;
  const pick = free[Math.min(shop.id % 3, free.length - 1)];
  return pick.label;
}

function money(n) { return n.toLocaleString('en-US') + ' ج.م'; }

const AREAS = ['الكل', 'الدقي', 'المهندسين', '٦ أكتوبر', 'فيصل', 'مدينة نصر'];
