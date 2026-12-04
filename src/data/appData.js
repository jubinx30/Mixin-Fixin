export const BUSINESS_INFO = {
  brandName: 'Catwinkle Holley',
  subtitle: 'BEVERAGE EXPERIENCES',
  subBrand: 'Mixin & Fixin',
  founder: "Ca'twinkle Campbell-Holley",
  location: 'Sanford, FL 32773 (Central Florida)',
  website: 'https://www.catwinkleholley.com/',
  phone: '(407) 238-3111',
  altPhone: '(386) 216-0702',
  email: 'Catwinkleh@gmail.com',
  altEmail: 'mixin.fixin@yahoo.com',
  bio: "Founded by licensed & certified entrepreneur Ca'twinkle Campbell-Holley in Sanford, Florida, Catwinkle Holley & Mixin & Fixin bring glam mobile bartending, botanical mocktail experiences, interactive classes, and event elegance across Central Florida.",
};

export const SIGNATURE_MOCKTAILS = [
  {
    id: 'garden-bloom',
    name: 'Garden Bloom',
    tagline: 'Floral, fresh, and refreshing.',
    image: '/images/garden-bloom.jpg',
    category: 'Floral',
    notes: 'Rosewater, wild hibiscus, muddled cucumber, sparkling elderflower, and edible viola blossom.',
    prepStyle: 'Zero-proof botanical coupe',
    dietary: ['Vegan', 'Gluten-Free', 'Zero-Proof'],
  },
  {
    id: 'citrus-reverie',
    name: 'Citrus Reverie',
    tagline: 'Bright. Zesty. Uplifting.',
    image: '/images/citrus-reverie.jpg',
    category: 'Citrus',
    notes: 'Blood orange, Meyer lemon, honeyed ginger shrub, rosemary sprig, and crisp tonic.',
    prepStyle: 'Artisanal rocks over crystal ice',
    dietary: ['Gluten-Free', 'Zero-Proof'],
  },
  {
    id: 'berry-bliss',
    name: 'Berry Bliss',
    tagline: 'Bold flavors, naturally crafted.',
    image: '/images/berry-bliss.jpg',
    category: 'Berry',
    notes: 'Crushed blackberries, French lavender syrup, tart lime, and botanical berry fizz.',
    prepStyle: 'Crushed ice botanical Collins',
    dietary: ['Vegan', 'Gluten-Free', 'Zero-Proof'],
  },
  {
    id: 'tropical-escape',
    name: 'Tropical Escape',
    tagline: 'A taste of paradise.',
    image: '/images/tropical-escape.jpg',
    category: 'Tropical',
    notes: 'Cold-pressed pineapple, passionfruit nectar, coconut water, fresh lime, and garden mint.',
    prepStyle: 'Chilled stemmed goblet',
    dietary: ['Vegan', 'Gluten-Free', 'Zero-Proof'],
  },
];

export const EXPERIENCES = [
  {
    id: 'signature-catwinkle',
    title: 'The Signature Catwinkle Experience',
    shortDesc: 'Elegant. Refreshing. Unforgettable.',
    description:
      'A beautifully curated selection of premium mocktails, designed to impress your guests.',
    price: 450,
    priceLabel: 'From $450',
    image: '/images/experience-trio.jpg',
    highlights: [
      { icon: 'menu', label: 'Custom Menu' },
      { icon: 'presentation', label: 'Elegant Presentation' },
      { icon: 'service', label: 'Professional Service' },
    ],
    included: [
      'Signature Mocktail Menu',
      'Stylish Bar Setup & Styling',
      'Fresh Botanicals & Edible Garnishes',
      'Crystal-Style Glassware & Ice Service',
      '2 Certified Beverage Mixologists',
    ],
  },
  {
    id: 'glam-pour',
    title: 'The Glam Pour (Dry-Hire)',
    shortDesc: 'Chic mobile bartending for intimate gatherings.',
    description:
      'Ideal for girls’ nights, bridal brunches, and intimate celebrations up to 15 guests with 2.5 hours of glam service.',
    price: 350,
    priceLabel: 'From $350',
    image: '/images/hero-coupe.jpg',
    highlights: [
      { icon: 'menu', label: 'Drink List Consultation' },
      { icon: 'presentation', label: 'Glam Bar Styling' },
      { icon: 'service', label: '2.5 Hours Service' },
    ],
    included: [
      '2.5 Hours Licensed Bartending',
      'Setup & Full Breakdown',
      'Glassware, Straws & Cocktail Napkins',
      'Custom Shopping & Drink Consultation',
    ],
  },
  {
    id: 'luxe-mix',
    title: 'The Luxe Mix Experience',
    shortDesc: 'Full-service bar styling & custom 3-drink menu.',
    description:
      '4 hours of high-energy Mixin & Fixin bartending with custom mixers, artisanal garnishes, and bespoke event styling.',
    price: 475,
    priceLabel: 'From $475',
    image: '/images/citrus-reverie.jpg',
    highlights: [
      { icon: 'menu', label: '3 Custom Signature Drinks' },
      { icon: 'presentation', label: 'Mixers & Garnishes Included' },
      { icon: 'service', label: '4 Hours Full Service' },
    ],
    included: [
      '4 Hours Licensed Bartending Service',
      'Custom Menu (Up to 3 Signature Drinks)',
      'House Mixers, Syrups & Fresh Garnishes',
      'Full Bar Styling & Cleanup',
    ],
  },
  {
    id: 'mocktail-tower',
    title: 'Mocktail Towers & Kid-Friendly Parties',
    shortDesc: 'Interactive tiered towers & playful zero-proof menus.',
    description:
      'Show-stopping tiered mocktail towers and themed kid-friendly mocktail bars with custom flavors and garnishes.',
    price: 300,
    priceLabel: 'From $300',
    image: '/images/berry-bliss.jpg',
    highlights: [
      { icon: 'menu', label: 'Custom Kid & Family Flavors' },
      { icon: 'presentation', label: 'Tiered Tower Centerpiece' },
      { icon: 'service', label: 'Interactive Pouring' },
    ],
    included: [
      'Tiered Mocktail Tower Display',
      'Custom Zero-Proof Flavors',
      'Edible Glitter & Fruit Garnish Bar',
      'Optional Bartending Class Add-on',
    ],
  },
];

export const INITIAL_EVENTS = [
  {
    id: 'evt-garden-gala',
    title: 'Garden Gala',
    date: '2025-04-10',
    displayDate: 'Apr 10, 2025 • 6:00 PM',
    venue: 'at The Carriage House',
    packageTitle: 'The Signature Catwinkle Experience',
    guestCount: '60–100 Guests',
    status: 'upcoming',
    image: '/images/garden-gala.jpg',
    notes: 'Botanical welcome coupes + Garden Bloom & Citrus Reverie station.',
  },
  {
    id: 'evt-spring-soiree',
    title: 'Sanford Spring Soirée',
    date: '2025-02-18',
    displayDate: 'Feb 18, 2025 • 5:30 PM',
    venue: 'at Lake Monroe Pavilion',
    packageTitle: 'The Luxe Mix Experience',
    guestCount: '30–60 Guests',
    status: 'past',
    image: '/images/experience-trio.jpg',
    notes: 'Three custom botanical pours with rosemary garnish bar.',
  },
];

export const GALLERY_ITEMS = [
  { id: 'gal-1', title: 'Garden Gala Centerpiece', image: '/images/garden-gala.jpg' },
  { id: 'gal-2', title: 'Signature Mocktail Trio', image: '/images/experience-trio.jpg' },
  { id: 'gal-3', title: 'Garden Bloom Coupe', image: '/images/garden-bloom.jpg' },
  { id: 'gal-4', title: 'Citrus Reverie Spritz', image: '/images/citrus-reverie.jpg' },
];
