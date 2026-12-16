export const hotel = {
  name: 'Rajputana Grand Palace',
  shortName: 'Rajputana',
  tagline: 'Where Royalty Finds Its Home',
  description: `Perched on the shores of eternity, Rajputana Grand Palace is a living ode to the valour and grace of Rajasthan's royal dynasties. Every corridor whispers stories of maharajas, every arch frames a masterpiece of Mughal and Rajput architecture.`,

  nav: [
    { label: 'Heritage', href: '#heritage' },
    { label: 'Suites', href: '#suites' },
    { label: 'Café', href: '#cafe' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Enquire', href: '#reservation', primary: true },
  ],

  heritage: {
    year: 1887,
    style: 'Indo-Saracenic Revival',
    architects: 'Sir Samuel Swinton Jacob & Badri Narayan',
    duration: '15 years',
    artisans: '2,000',
    details: [
      {
        title: 'A Legacy of Honour',
        text: 'Built over 15 years by 2,000 artisans, the palace blends Rajput and Mughal aesthetics with European detailing. The winged archways and jharokha balconies tell a story of cultural confluence.',
      },
      {
        title: 'The Royal Court',
        text: 'The Diwan-e-Khas features a 12-metre domed ceiling inlaid with 24-karat gold leaf. Here, the Maharaja held court under a canopy of crystal chandeliers imported from Bohemia.',
      },
      {
        title: 'Modern Renaissance',
        text: 'Restored in 2024 by a passionate team of conservationists, the palace now opens its doors as the world\'s most exclusive heritage hotel, marrying 19th-century grandeur with 21st-century luxury.',
      },
    ],
  },

  rooms: [
    {
      id: 'maharaja-suite',
      title: 'Maharaja Suite',
      subtitle: 'Royal Residence · 700 sq ft',
      price: '₹2,50,000',
      per: 'night',
      description:
        'Once the private chambers of the Maharaja himself. Four-poster rosewood bed, a private jhula balcony over the courtyard, and a bathtub carved from a single block of Makrana marble.',
      features: ['Butler Service', 'Private Terrace', 'Marble Bath', 'Gold Fixtures', 'Heritage View'],
      gradient: 'from-amber-900/80 via-stone-800/50 to-stone-900',
    },
    {
      id: 'royal-chamber',
      title: 'Royal Chamber',
      subtitle: 'Heritage View · 500 sq ft',
      price: '₹1,20,000',
      per: 'night',
      description:
        'Overlooking the Aravalli hills, these chambers were designed for visiting royalty. Original stained-glass windows cast jewel-toned light across hand-knotted silk carpets.',
      features: ['Heritage View', 'Stained Glass', 'Silk Carpets', 'Turndown Service', 'Library Access'],
      gradient: 'from-ruby-900/60 via-stone-800/40 to-stone-900',
    },
    {
      id: 'garden-pavilion',
      title: 'Garden Pavilion',
      subtitle: 'Courtyard View · 400 sq ft',
      price: '₹75,000',
      per: 'night',
      description:
        'Nestled within the Mughal Gardens, these pavilions offer direct access to the fountains and flowering frangipani. A private plunge pool overlooks the marble water terrace.',
      features: ['Plunge Pool', 'Garden Access', 'Fountain View', 'Outdoor Shower', 'Breakfast'],
      gradient: 'from-emerald-900/60 via-stone-800/40 to-stone-900',
    },
  ],

  cafe: {
    name: 'The Marble Arch Café',
    tagline: 'Where History Brews',
    description:
      'Tucked beneath the original arched colonnade, The Marble Arch Café serves single-origin coffees roasted in Jodhpur and pastries baked in a century-old tandoor. The aroma of cardamom and rose mingles with the cool breath of marble.',
    signature: [
      { name: 'Saffron Latte', desc: 'Kashmiri saffron, honey, oat milk, cardamom', price: '₹850' },
      { name: 'Rose Petal Croissant', desc: 'Layered with rose-petal jam and white chocolate ganache', price: '₹650' },
      { name: "Maharaja's Blend", desc: 'Single-origin Yercaud dark roast, cold-brewed 24 hours', price: '₹950' },
      { name: 'Pistachio Baklava', desc: 'Crisp phyllo, house-made pistachio paste, orange-blossom honey', price: '₹750' },
    ],
    chef: {
      name: 'Ananya Rathore',
      title: 'Executive Pastry Chef',
      bio: 'Trained at Le Cordon Bleu Paris and previously at The Connaught London, Chef Ananya returned to her Rajasthani roots to redefine palace patisserie. Her creations are a dialogue between French technique and Indian heritage.',
    },
  },

  dining: {
    title: 'The Golden Thali Experience',
    tagline: 'A Feast for the Senses',
    description:
      'Dine under a 19th-century crystal chandelier in the Rang Mahal. Each thali is a 24-course journey through Rajasthan, served on hand-hammered silver by attendants in royal livery.',
    menus: [
      {
        name: 'Royal Thali',
        items: 'Laal Maas, Safed Maas, Ker Sangri, Gatte ki Sabzi, Dal Baati Churma, Bajre ki Roti, Saffron Rice',
        price: '₹12,000',
      },
      {
        name: 'Heritage Tasting',
        items: '18-course chef\'s selection pairing Rajasthani classics with French techniques',
        price: '₹18,000',
      },
    ],
  },

  experiences: [
    { icon: 'Spa', title: 'Royal Spa', desc: 'Ayurvedic treatments in a 200-year-old stepwell. Shirodhara with warm herb-infused oils under a dome of hand-painted constellations.' },
    { icon: 'Pool', title: 'Infinity Pool', desc: 'The edge dissolves into the Aravalli horizon. Swim beneath 16th-century stone chhatris as the sun sets over the desert.' },
    { icon: 'Walk', title: 'Heritage Walk', desc: 'Curated by the palace archivist. Walk through hidden courtyards, the original kitchen, and the armory where swords still bear battle scars.' },
    { icon: 'Music', title: 'Sunset Sitar', desc: 'Each evening, a sitar performance on the Jal Mahal terrace. The sound reverberates across the water as diyas float on the surface.' },
    { icon: 'Event', title: 'Royal Celebrations', desc: 'Bespeak weddings, galas, and corporate retreats. The palace event team orchestrates experiences that rival the grandeur of a royal wedding.' },
  ],

  testimonials: [
    { name: 'Elizabeth & James Whittaker', location: 'London, UK', text: 'We have stayed at the world\'s finest hotels, but nothing compares to watching sunrise from the Maharaja Suite balcony. The palace doesn\'t host you — it adopts you.', rating: 5 },
    { name: 'Akira Tanaka', location: 'Tokyo, Japan', text: 'The Marble Arch Café\'s Saffron Latte is the single best thing I have ever tasted. I returned three mornings in a row. The chef remembered my name on day two.', rating: 5 },
    { name: 'The Patel Family', location: 'Mumbai, India', text: 'Our daughter\'s wedding at the palace was a fairy tale. The team transformed the Mughal Gardens into a constellation of marigold lights. Every guest wept.', rating: 5 },
  ],

  awards: [
    { org: 'World Travel Awards', year: '2025', title: 'World\'s Leading Heritage Hotel' },
    { org: 'Condé Nast', year: '2025', title: 'Gold List — Best Palace Stays' },
    { org: 'Forbes Travel Guide', year: '2025', title: 'Five-Star Award' },
    { org: 'Michelin Key', year: '2025', title: 'Three Keys — Exceptional Stay' },
  ],

  contact: {
    address: 'Rajputana Grand Palace, Amber Road, Jaipur, Rajasthan 302001, India',
    phone: '+91 141 555 0200',
    email: 'concierge@rajputanagrand.com',
    instagram: '@rajputana_grand',
    hashtag: '#RajputanaGrand',
    nearby: [ 'Amber Fort (3.2 km)', 'Hawa Mahal (8.5 km)', 'City Palace (9 km)', 'Jantar Mantar (9.2 km)', 'Jaipur Airport (15 km)' ],
  },
}
