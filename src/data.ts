import { Product } from './types';

export const products: Product[] = [
  {
    id: 'gefersa-signature',
    name: 'Gefersa Signature Roast',
    category: 'coffee',
    price: 14.50,
    description: 'Floral jasmine notes paired with smooth local honey undertones. Handpicked from Oromia’s high-altitude volcanic soils.',
    longDescription: 'Our hallmark roast, sourced entirely from the volcanic micro-regions of Gefersa, Oromia. Every cherry is selected by hand at its absolute peak of ripeness, slow-roasted in micro-batches to bring out a delicate jasmine aroma, vibrant citrus acidity, and a luxurious honey-like finish. It represents the quintessential taste of Gefersa’s high-altitude soil.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA24_sVExa-8VBeYoKyapV1Dy427t8KO4FzsO_4Q5VEtM4TAnO9CHz3TCaW8Vl4KS0GyoSCvhCjx6L6Wp_iJaTC7W3sG4sp0o51ylHOJfNXHDNQRgyZvK8CRxVD1PlaPbbh3fRi3Lgv6I8-zpiyKG-KCMwK6_lccXudUFXzq0Rf60_dnd_6A7V2-BL0IikIIWmWt0UKvqaQpyB27DE6-MhxvvKPHEqY1KTJzlEhrTgGoM5wTjlmVSoF',
    origin: 'Gefersa Highlands, Oromia, Ethiopia',
    profile: 'Jasmine, Orange Blossom, Sweet Honey',
    attributes: [
      { label: 'Altitude', value: '2,100m - 2,300m' },
      { label: 'Process', value: 'Washed, Sun-Dried' },
      { label: 'Roast Level', value: 'Medium-Light' },
      { label: 'Body', value: 'Silky & Elegant' }
    ],
    options: [
      { name: 'Roast Level', choices: ['Medium-Light (Recommended)', 'Medium', 'Dark'] },
      { name: 'Grind Size', choices: ['Whole Bean', 'Filter / Drip', 'Espresso', 'French Press', 'Traditional Ethiopian'] }
    ]
  },
  {
    id: 'oromia-heritage-dark',
    name: 'Oromia Heritage Dark',
    category: 'coffee',
    price: 13.90,
    description: 'A deep, bold roast featuring notes of dark chocolate, ripe wild berries, and an elegant earthy background.',
    longDescription: 'Crafted for those who adore a full-bodied cup with rich complexity. The Oromia Heritage Dark roast showcases the robust depth of volcanic soil, slow-roasted slightly longer to caramelize the natural sugars. It releases intense cocoa aromatics, a velvety body, and subtle berry undertones that cut through milk beautifully.',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop',
    origin: 'Oromia Forest Regions, Ethiopia',
    profile: 'Dark Chocolate, Blackberry, Toasted Walnut',
    attributes: [
      { label: 'Altitude', value: '1,900m - 2,100m' },
      { label: 'Process', value: 'Natural / Dry Process' },
      { label: 'Roast Level', value: 'Dark' },
      { label: 'Body', value: 'Rich, Velvety & Heavy' }
    ],
    options: [
      { name: 'Roast Level', choices: ['Dark (Recommended)', 'French Roast'] },
      { name: 'Grind Size', choices: ['Whole Bean', 'Espresso', 'Filter / Drip', 'French Press'] }
    ]
  },
  {
    id: 'stone-ground-creamy',
    name: 'Stone-Ground Creamy Peanut Butter',
    category: 'peanut-butter',
    price: 8.50,
    description: '100% organic, cold-press stone-ground. Exquisite, velvety smooth consistency with rich natural oils.',
    longDescription: 'Our legendary stone-ground creamy peanut butter is made with exactly one ingredient: slow-roasted organic Oromian peanuts. Ground continuously on traditional cold-press stone mills for over 8 hours to ensure a microscopic, ultra-velvety texture that preserves the vital nutrients, rich healthy fats, and pure unadulterated flavor.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBSob6qWvl4vig9Al3xxNHoaiMpMtmcZchehD59HqSFp_zU01o1uLxBhXlG2sRFgiNbZLeGzvNTyBY2PiSrj_y3-CcU1RA6XDdaB2haW_rbCt5z2E_lcprU2nRj8f1knhzt5TFAzIRwa-I0o1XrVIeJ6oNKmIaETFDt7AFd3KbeJemmwnFfTCCKpbvRVxcMR1OavIQx1lPFmxXegP75FzmRdT8lKcsSTdS0ByQLf5lRXNVlsY7aEW5b',
    origin: 'Gefersa Agricultural Cooperative, Oromia',
    profile: 'Intense roasted peanut, sweet buttery finish',
    attributes: [
      { label: 'Ingredients', value: '100% Organic Peanuts' },
      { label: 'Texture', value: 'Stone-Ground Silky' },
      { label: 'Additives', value: 'Zero (No sugar, salt, or palm oil)' },
      { label: 'Protein', value: '8g per serving' }
    ],
    options: [
      { name: 'Jar Size', choices: ['Standard (350g)', 'Family Size (750g) (+$5.00)'] }
    ]
  },
  {
    id: 'artisanal-crunchy-salt',
    name: 'Artisanal Extra Crunchy Peanut Butter',
    category: 'peanut-butter',
    price: 9.00,
    description: 'Slow-roasted peanuts with a dash of hand-harvested rift valley salt and crunchy caramelized peanut bits.',
    longDescription: 'For those who appreciate texture and contrast. We combine our ultra-rich stone-ground base with generous chunks of crushed, caramelized roasted peanuts and a delicate sprinkle of hand-harvested Rift Valley sea salt. Each spoonful provides a satisfying, buttery crunch that elevates toast, apples, or spoons.',
    image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?q=80&w=600&auto=format&fit=crop',
    origin: 'Gefersa & Rift Valley Cooperative, Oromia',
    profile: 'Salty-Sweet, Roasted, Crispy Crunch',
    attributes: [
      { label: 'Ingredients', value: 'Organic Peanuts, Rift Valley Sea Salt' },
      { label: 'Texture', value: 'Highly Textured & Crunchy' },
      { label: 'Additives', value: 'No added sugar or hydrogenated oils' },
      { label: 'Protein', value: '8g per serving' }
    ],
    options: [
      { name: 'Jar Size', choices: ['Standard (350g)', 'Family Size (750g) (+$5.00)'] }
    ]
  },
  {
    id: 'honey-infused-creamy',
    name: 'Forest Honey Infused Peanut Butter',
    category: 'peanut-butter',
    price: 9.80,
    description: 'A decadent combination of our stone-ground peanuts and premium dark forest honey from Gefersa.',
    longDescription: 'A match made in heaven. We gently swirl pure, dark, medicinal-grade forest honey harvested by traditional beekeepers in the Gefersa highlands directly into our stone-ground peanut butter. It creates a rich, sweet, aromatic spread with floral forest undertones and zero refined sugars.',
    image: 'https://images.unsplash.com/photo-1587132137056-bfbf0166836e?q=80&w=600&auto=format&fit=crop',
    origin: 'Gefersa Forest & Farms, Oromia',
    profile: 'Rich peanut with floral forest honey sweetness',
    attributes: [
      { label: 'Ingredients', value: 'Organic Peanuts, Gefersa Forest Honey' },
      { label: 'Texture', value: 'Smooth & Luscious' },
      { label: 'Sweetener', value: '100% Raw Forest Honey' },
      { label: 'Protein', value: '7g per serving' }
    ],
    options: [
      { name: 'Jar Size', choices: ['Standard (350g)', 'Family Size (750g) (+$5.00)'] }
    ]
  }
];

export const values = [
  {
    id: 'sustainability',
    title: 'Sustainability',
    icon: 'eco',
    description: 'We prioritize eco-friendly farming and manufacturing processes that protect the Oromia ecosystem for future generations.'
  },
  {
    id: 'fairtrade',
    title: 'Fair Trade',
    icon: 'handshake',
    description: 'We ensure our farmers receive premium prices for their harvest, fostering economic stability within the Gefersa community.'
  },
  {
    id: 'purity',
    title: 'Purity',
    icon: 'nutrition',
    description: 'Zero additives, zero preservatives. Our peanut butter and coffee are 100% natural, just as nature intended.'
  },
  {
    id: 'excellence',
    title: 'Excellence',
    icon: 'precision_manufacturing',
    description: 'We hold ourselves to the highest global standards of manufacturing while maintaining local artisanal heart.'
  }
];
