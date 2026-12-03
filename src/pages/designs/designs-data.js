/* =========================================
   MOHINIRAJ - RANGOLI STENCIL COLLECTION DATA
   ========================================= */

export const WHATSAPP_NUMBER = '918530444266';

export const designCollections = [
  {
    id: 'all',
    label: 'All designs',
    countLabel: 'All designs'
  },
  {
    id: 'sanskar-bharti',
    label: 'Sanskar Bharti'
  },
  {
    id: 'south-indian-kolam',
    label: 'South Indian Kolam'
  },
  {
    id: 'padmja',
    label: 'Padmja'
  },
  {
    id: 'symbolic-patterns',
    label: 'Symbolic Patterns'
  }
];

const images = {
  sanskar: '/assets/products/sanskar-bharti-set-12.svg',
  kolam: '/assets/products/kolam-set-12.svg',
  padmja: '/assets/products/padmaja-set-12.svg',
  alpana: '/assets/products/alpana-set.svg',
  border: '/assets/products/border-patti-a1.svg',
  saraswati: '/assets/products/saraswati.svg'
};

/* Real product photos, matched to the reference catalogue. */
const productPhotos = {
  'sanskar-bharti-set-of-04': '/assets/products/designs/dsc06772.jpg',
  'sanskar-bharti-set-of-06': '/assets/products/designs/dsc08635.jpg',
  'sanskar-bharti-set-of-09': '/assets/products/designs/p6150065.jpg',
  'sanskar-bharti-set-of-12': '/assets/products/designs/dsc06772.jpg',
  'ashriya-kolam-yantra': '/assets/products/designs/p6150065.jpg',
  'ashriya-kolam-yantra-with-back-plate':
    '/assets/products/designs/dsc08635.jpg',
  'kolam-set-of-06': '/assets/products/designs/dsc06765.jpg',
  'kolam-set-of-12': '/assets/products/designs/dsc06768.jpg',
  'gopadma-ganpati': '/assets/products/designs/dsc06763.jpg',
  kamal: '/assets/products/designs/dsc08635.jpg',
  'padmaja-set-of-06': '/assets/products/designs/dsc06763.jpg',
  'padmaja-set-of-12': '/assets/products/designs/dsc06769.jpg',
  'aaripanna-border-paatti': '/assets/products/designs/dsc06769.jpg',
  'alpana-set': '/assets/products/designs/dsc06763.jpg',
  'asht-laxmi-yantra': '/assets/products/designs/dsc06768.jpg',
  'asht-laxmi-yantra-with-back-plate':
    '/assets/products/designs/p6150065.jpg',
  'big-nath': '/assets/products/designs/dsc06765.jpg',
  'border-patti-a-1': '/assets/products/designs/dsc06765.jpg',
  'border-patti-b-1': '/assets/products/designs/dsc06768.jpg',
  'kubar-yantra': '/assets/products/designs/dsc06763.jpg',
  'kubar-yantra-with-back-plate': '/assets/products/designs/dsc06769.jpg',
  'laxmi-yantra': '/assets/products/designs/dsc06765.jpg',
  'laxmi-yantra-with-back-plate': '/assets/products/designs/dsc06772.jpg',
  namavali: '/assets/products/designs/dsc06769.jpg',
  'nath-combo': '/assets/products/designs/dsc06769.jpg',
  'om-shubha-chine-set': '/assets/products/designs/dsc06763.jpg',
  'pavle-pair-red': '/assets/products/designs/dsc08635.jpg',
  'pavle-pair-white': '/assets/products/designs/dsc06772.jpg',
  'sankruti-set': '/assets/products/designs/dsc06765.jpg',
  saraswati: '/assets/products/designs/dsc08635.jpg',
  'saraswati-with-black-plate': '/assets/products/designs/p6150065.jpg',
  'sat-var-rangoli': '/assets/products/designs/dsc06768.jpg',
  'shree-shubha-chine-set': '/assets/products/designs/p6150065.jpg',
  'shubha-chine-set': '/assets/products/designs/dsc06763.jpg',
  'small-nath': '/assets/products/designs/dsc06768.jpg',
  'swastik-shubha-chine-set': '/assets/products/designs/dsc06765.jpg',
  'trishakti-yantra': '/assets/products/designs/dsc06772.jpg'
};

/**
 * Creates the shared product record used by the collection cards and the
 * individual detail pages.
 */
const design = ({
  id,
  slug,
  name,
  category,
  categoryId,
  size,
  price,
  unit = '',
  material = 'Polymer',
  image,
  bestseller = false,
  colours = ['White'],
  description
}) => ({
  id,
  slug,
  name,
  category,
  categoryId,
  size,
  price,
  unit,
  material,
  colour: colours.join(', '),
  image,
  bestseller,
  description:
    description ||
    `${name} rangoli stencil. Size: ${size}. Available colours: ${colours.join(
      ', '
    )}.`,
  searchText: [
    name,
    category,
    size,
    material,
    ...colours,
    'reusable rangoli stencil',
    'rangoli',
    'stencil'
  ]
    .join(' ')
    .toLowerCase()
});

const designList = [
  /* ---------- Sanskar Bharti ---------- */
  design({
    id: 1,
    slug: 'sanskar-bharti-set-of-04',
    name: 'Sanskar Bharti Set of 04',
    category: 'Sanskar Bharti',
    categoryId: 'sanskar-bharti',
    size: '6" Inch X 8" Inch',
    price: 250,
    material: 'Polymer',
    image: images.sanskar,
    description:
      'A compact set of four coordinated Sanskar Bharti motifs, ideal for doorways, pooja spaces and everyday festive decoration.'
  }),
  design({
    id: 2,
    slug: 'sanskar-bharti-set-of-06',
    name: 'Sanskar Bharti Set of 06',
    category: 'Sanskar Bharti',
    categoryId: 'sanskar-bharti',
    size: '6" Inch X 8" Inch',
    price: 325,
    material: 'Polymer',
    image: images.sanskar,
    description:
      'Six balanced Sanskar Bharti patterns that mix beautifully for borders, centre motifs and complete entrance designs.'
  }),
  design({
    id: 3,
    slug: 'sanskar-bharti-set-of-09',
    name: 'Sanskar Bharti Set of 09',
    category: 'Sanskar Bharti',
    categoryId: 'sanskar-bharti',
    size: '10" Inch X 7" Inch',
    price: 475,
    material: 'Polymer',
    image: images.sanskar,
    description:
      'A larger nine-piece collection with room for detailed borders, lotus motifs and traditional Sanskar Bharti layouts.'
  }),
  design({
    id: 4,
    slug: 'sanskar-bharti-set-of-12',
    name: 'Sanskar Bharti Set of 12',
    category: 'Sanskar Bharti',
    categoryId: 'sanskar-bharti',
    size: '11.5" Inch X 7.5" Inch',
    price: 625,
    material: 'Polymer',
    image: images.sanskar,
    bestseller: true,
    description:
      'Our most-loved Sanskar Bharti set with twelve reusable pieces for grand pooja setups, festivals and family celebrations.'
  }),

  /* ---------- South Indian Kolam ---------- */
  design({
    id: 5,
    slug: 'ashriya-kolam-yantra',
    name: 'Ashriya Kolam Yantra',
    category: 'South Indian Kolam',
    categoryId: 'south-indian-kolam',
    size: '4.5" Inch X 4.5" Inch',
    price: 12,
    material: 'Acrylic',
    image: images.kolam,
    colours: ['White', 'Orange', 'Yellow', 'Red'],
    description:
      'A small Ashriya Kolam Yantra for precise dot-and-line kolam patterns, perfect for daily pooja and quick festive touches.'
  }),
  design({
    id: 6,
    slug: 'ashriya-kolam-yantra-with-back-plate',
    name: 'Ashriya Kolam Yantra with Back Plate',
    category: 'South Indian Kolam',
    categoryId: 'south-indian-kolam',
    size: '5" Inch (Round)',
    price: 20,
    material: 'Acrylic',
    image: images.kolam,
    colours: ['White', 'Red'],
    description:
      'The Ashriya Kolam Yantra paired with a round back plate for a neat, stable kolam outline every time.'
  }),
  design({
    id: 7,
    slug: 'kolam-set-of-06',
    name: 'Kolam Set of 06',
    category: 'South Indian Kolam',
    categoryId: 'south-indian-kolam',
    size: '11.5" Inch X 7.5" Inch',
    price: 350,
    material: 'Polymer',
    image: images.kolam,
    description:
      'Six classic kolam patterns with flowing curves and dot grids, ready to mix into a complete South Indian floor design.'
  }),
  design({
    id: 8,
    slug: 'kolam-set-of-12',
    name: 'Kolam Set of 12',
    category: 'South Indian Kolam',
    categoryId: 'south-indian-kolam',
    size: '15" Inch X 10" Inch',
    price: 575,
    material: 'Polymer',
    image: images.kolam,
    bestseller: true,
    description:
      'A generous twelve-piece kolam set for larger entrances, festive pookalam-style layouts and repeatable geometric borders.'
  }),

  /* ---------- Padmja ---------- */
  design({
    id: 9,
    slug: 'gopadma-ganpati',
    name: 'Gopadma Ganpati',
    category: 'Padmja',
    categoryId: 'padmja',
    size: '5" Inch X 5" Inch',
    price: 12,
    material: 'Acrylic',
    image: images.padmja,
    description:
      'A Gopadma Ganpati motif with soft lotus-inspired curves, ideal for Ganesh Chaturthi and pooja room decoration.'
  }),
  design({
    id: 10,
    slug: 'kamal',
    name: 'Kamal',
    category: 'Padmja',
    categoryId: 'padmja',
    size: '5" Inch X 3" Inch',
    price: 12,
    material: 'Acrylic',
    image: images.padmja,
    description:
      'A graceful lotus (kamal) stencil that works beautifully as a centrepiece or as a repeating accent around a larger rangoli.'
  }),
  design({
    id: 11,
    slug: 'padmaja-set-of-06',
    name: 'Padmaja Set of 06',
    category: 'Padmja',
    categoryId: 'padmja',
    size: '8.5" Inch X 6" Inch',
    price: 249,
    material: 'Polymer',
    image: images.padmja,
    description:
      'Six Padmja patterns built around lotus forms and balanced petals for a calm, traditional entrance design.'
  }),
  design({
    id: 12,
    slug: 'padmaja-set-of-12',
    name: 'Padmaja Set of 12',
    category: 'Padmja',
    categoryId: 'padmja',
    size: '10" Inch X 7" Inch',
    price: 449,
    material: 'Polymer',
    image: images.padmja,
    bestseller: true,
    description:
      'Our bestselling Padmja collection with twelve coordinated lotus motifs for layered, symmetrical festive rangoli.'
  }),

  /* ---------- Symbolic Patterns ---------- */
  design({
    id: 13,
    slug: 'aaripanna-border-paatti',
    name: 'Aaripanna border Paatti',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '12" Inch X 3" Inch',
    price: 175,
    material: 'Polymer',
    image: images.border,
    colours: ['White', 'Orange', 'Yellow', 'Red'],
    description:
      'A long Aaripanna border paatti for clean threshold lines and repeating decorative edges.'
  }),
  design({
    id: 14,
    slug: 'alpana-set',
    name: 'Alpana Set',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '9.5" Inch X 8" Inch',
    price: 199,
    material: 'Polymer',
    image: images.alpana,
    bestseller: true,
    description:
      'A bestselling Alpana set with flowing folk motifs that create a soft, hand-drawn look in minutes.'
  }),
  design({
    id: 15,
    slug: 'asht-laxmi-yantra',
    name: 'Asht - Laxmi Yantra',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '4" Inch X 4" Inch',
    price: 12,
    material: 'Acrylic',
    image: images.saraswati,
    colours: ['White', 'Orange', 'Yellow', 'Red'],
    description:
      'A compact Asht-Laxmi Yantra for pooja rooms, wealth rituals and small symbolic rangoli accents.'
  }),
  design({
    id: 16,
    slug: 'asht-laxmi-yantra-with-back-plate',
    name: 'Asht - Laxmi Yantra with Back Plate',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '5" Inch (Round)',
    price: 20,
    material: 'Acrylic',
    image: images.saraswati,
    colours: ['White', 'Red'],
    description:
      'Asht-Laxmi Yantra with a round back plate for a stable, precise finish during pooja and festive rituals.'
  }),
  design({
    id: 17,
    slug: 'big-nath',
    name: 'Big Nath',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '12" Inch X 6" Inch',
    price: 49,
    material: 'Acrylic',
    image: images.border,
    description:
      'A large nath motif inspired by traditional Maharashtrian jewellery, perfect as a bold festive centrepiece.'
  }),
  design({
    id: 18,
    slug: 'border-patti-a-1',
    name: 'Border Patti (A 1)',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '12" Inch X 3" Inch',
    price: 175,
    material: 'Polymer',
    image: images.border,
    bestseller: true,
    description:
      'A bestselling border patti with crisp repeating motifs for framing rangoli and decorating thresholds.'
  }),
  design({
    id: 19,
    slug: 'border-patti-b-1',
    name: 'Border Patti (B 1)',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '12" Inch X 3" Inch',
    price: 175,
    material: 'Polymer',
    image: images.border,
    description:
      'The B 1 border patti offers a complementary repeating edge that pairs beautifully with Border Patti A 1.'
  }),
  design({
    id: 20,
    slug: 'kubar-yantra',
    name: 'Kubar Yantra',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '4" Inch X 4" Inch',
    price: 12,
    material: 'Acrylic',
    image: images.saraswati,
    description:
      'A small Kubar Yantra stencil for traditional pooja layouts and symbolic floor art.'
  }),
  design({
    id: 21,
    slug: 'kubar-yantra-with-back-plate',
    name: 'Kubar Yantra with Back Plate',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '5" Inch (Round)',
    price: 20,
    material: 'Acrylic',
    image: images.saraswati,
    colours: ['White', 'Red'],
    description:
      'Kubar Yantra with a round back plate, giving the motif a clean edge and extra stability while filling colour.'
  }),
  design({
    id: 22,
    slug: 'laxmi-yantra',
    name: 'Laxmi Yantra',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '4" Inch X 4" Inch',
    price: 12,
    material: 'Acrylic',
    image: images.saraswati,
    description:
      'A compact Laxmi Yantra for Diwali pooja, wealth rituals and elegant symbolic rangoli accents.'
  }),
  design({
    id: 23,
    slug: 'laxmi-yantra-with-back-plate',
    name: 'Laxmi Yantra with Back Plate',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '5" Inch (Round)',
    price: 20,
    material: 'Acrylic',
    image: images.saraswati,
    colours: ['White', 'Red'],
    description:
      'Laxmi Yantra with a round back plate for a crisp, stable outline during festival preparations.'
  }),
  design({
    id: 24,
    slug: 'namavali',
    name: 'Namavali',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '4" Inch X 4" Inch',
    price: 79,
    material: 'Acrylic',
    image: images.alpana,
    description:
      'A Namavali stencil for devotional lettering and traditional pooja decoration.'
  }),
  design({
    id: 25,
    slug: 'nath-combo',
    name: 'Nath Combo',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '12" X 6" & 6" X 3" Inch',
    price: 60,
    material: 'Acrylic',
    image: images.border,
    description:
      'A two-piece nath combo with a large statement motif and a smaller matching accent for festive rangoli.'
  }),
  design({
    id: 26,
    slug: 'om-shubha-chine-set',
    name: 'Om Shubha Chine Set',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '2" Inch X 2" Inch',
    price: 30,
    material: 'Acrylic',
    image: images.alpana,
    description:
      'A small Om Shubha Chine set with auspicious symbols for doorways, pooja rooms and compact rangoli.'
  }),
  design({
    id: 27,
    slug: 'pavle-pair-red',
    name: 'Pavle Pair (Red)',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '2" Inch X 2" Inch',
    price: 20,
    unit: 'Per pair',
    material: 'Acrylic',
    image: images.alpana,
    description:
      'A pair of traditional red pavle footprints, used to welcome guests and invite prosperity into the home.'
  }),
  design({
    id: 28,
    slug: 'pavle-pair-white',
    name: 'Pavle Pair (White)',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '2" Inch X 2" Inch',
    price: 15,
    unit: 'Per pair',
    material: 'Acrylic',
    image: images.alpana,
    description:
      'A pair of white pavle footprints for a soft, elegant welcome design at the entrance.'
  }),
  design({
    id: 29,
    slug: 'sankruti-set',
    name: 'Sankruti Set',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '5.5" Inch X 6" Inch',
    price: 115,
    material: 'Polymer',
    image: images.alpana,
    description:
      'A Sankruti set of traditional motifs for Makar Sankranti and festive entrance decoration.'
  }),
  design({
    id: 30,
    slug: 'saraswati',
    name: 'Saraswati',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '5" Inch X 5" Inch',
    price: 10,
    material: 'MDF',
    image: images.saraswati,
    bestseller: true,
    description:
      'A bestselling Saraswati motif for Vasant Panchami, pooja rooms and study spaces.'
  }),
  design({
    id: 31,
    slug: 'saraswati-with-black-plate',
    name: 'Saraswati with Black Plate',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '5" Inch X 5" Inch',
    price: 25,
    material: 'MDF',
    image: images.saraswati,
    colours: ['White', 'Orange', 'Yellow', 'Red', 'Black'],
    description:
      'The Saraswati stencil paired with a black back plate for a bold, display-ready finish.'
  }),
  design({
    id: 32,
    slug: 'sat-var-rangoli',
    name: 'Sat Var Rangoli',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '5.5" Inch X 6" Inch',
    price: 160,
    material: 'Polymer',
    image: images.alpana,
    colours: ['Red', 'White'],
    description:
      'A Sat Var Rangoli stencil with seven repeating elements for balanced, rhythmic floor patterns.'
  }),
  design({
    id: 33,
    slug: 'shree-shubha-chine-set',
    name: 'Shree Shubha Chine Set',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '2" Inch X 2" Inch',
    price: 30,
    material: 'Acrylic',
    image: images.alpana,
    description:
      'A compact Shree Shubha Chine set for auspicious symbols and small pooja rangoli.'
  }),
  design({
    id: 34,
    slug: 'shubha-chine-set',
    name: 'Shubha Chine Set',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '5.5" Inch X 6" Inch',
    price: 99,
    material: 'Polymer',
    image: images.alpana,
    description:
      'A Shubha Chine set with traditional auspicious motifs for festivals, housewarming and pooja ceremonies.'
  }),
  design({
    id: 35,
    slug: 'small-nath',
    name: 'Small Nath',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '6" Inch X 6" Inch',
    price: 20,
    material: 'Acrylic',
    image: images.border,
    description:
      'A smaller nath motif for delicate festive accents and compact entrance designs.'
  }),
  design({
    id: 36,
    slug: 'swastik-shubha-chine-set',
    name: 'Swastik Shubha Chine Set',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '2" Inch X 2" Inch',
    price: 30,
    material: 'Acrylic',
    image: images.alpana,
    description:
      'A small Swastik Shubha Chine set with auspicious symbols for doorways and pooja spaces.'
  }),
  design({
    id: 37,
    slug: 'trishakti-yantra',
    name: 'Trishakti Yantra',
    category: 'Symbolic Patterns',
    categoryId: 'symbolic-patterns',
    size: '6" Inch X 3" Inch',
    price: 15,
    material: 'Acrylic',
    image: images.saraswati,
    colours: ['White', 'Red'],
    description:
      'A Trishakti Yantra stencil for symbolic pooja rangoli and traditional floor decoration.'
  })
];

export const designs = designList.map((product) => ({
  ...product,
  image: productPhotos[product.slug] || product.image
}));

export const designDetailPath = (slug) => `/pages/designs/${slug}.html`;

export const designsByCategory = (categoryId) =>
  designs.filter((item) => item.categoryId === categoryId);

export const getDesignBySlug = (slug) =>
  designs.find((item) => item.slug === slug);

export const getRelatedDesigns = (product) =>
  designs.filter(
    (item) =>
      item.categoryId === product.categoryId && item.slug !== product.slug
  );

export const formatPrice = (value) => `₹${value.toLocaleString('en-IN')}`;

export const designWhatsAppLink = (product) => {
  const message = product
    ? `Hello Mohiniraj Rangoli! I would like to enquire about ${product.name} (${product.size}).`
    : 'Hello Mohiniraj Rangoli! I would like to enquire about your rangoli stencils.';

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};
