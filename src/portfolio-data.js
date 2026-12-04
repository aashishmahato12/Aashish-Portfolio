// Web-sized copies of the supplied source work in Aashish - Pro/.
// Originals remain untouched. Add verified client/project details as they arrive.

const poster = '/media/posters';
const photo = '/media/photos';
const brand = '/media/branding';
const design = '/media/design';
const logo = '/media/logos';

export const savariCollaborators = [
  { name: 'Aashish Mahato', role: 'UI design & video production', photo: `${photo}/tree-final-18-small.webp` },
  { name: 'Prabesh Shrestha', role: 'Development', photo: `${photo}/prabesh-shrestha.webp` },
  { name: 'Biraj Sharma', role: 'Project management', photo: `${photo}/biraj-sharma-small.webp` },
];

export const heroReel = {
  id: 'showreel',
  type: 'video',
  title: 'Current showreel',
  category: 'Film',
  src: 'https://res.cloudinary.com/ghmgpvvn/video/upload/v1791543451/hero.mp4',
  mobileSrc: 'https://res.cloudinary.com/ghmgpvvn/video/upload/v1791543451/hero.mp4',
  poster: '/videos/hero-poster.webp',
};

export const featuredProjects = [
  {
    id: 'mustang-film', title: 'Mustang', category: 'Travel Film',
    description: 'A travel film through the landscapes of Mustang, Nepal.',
    cover: `${poster}/mustang.webp`,
    media: [{ id: 'mustang-video', type: 'video', title: 'Mustang travel film', category: 'Film', src: 'https://res.cloudinary.com/ghmgpvvn/video/upload/v1791545360/Timeline_1.mp4', poster: `${poster}/mustang.webp` }],
  },
  {
    id: 'manang-film', title: 'Manang', category: 'Travel Film',
    description: 'Moving images of Manang and its Himalayan landscape.',
    cover: `${poster}/manang-thumbnail.webp`,
    media: [{ id: 'manang-video', type: 'video', title: 'Manang travel film', category: 'Film', src: 'https://res.cloudinary.com/ghmgpvvn/video/upload/v1791546684/Manange.mp4', poster: `${poster}/manang-thumbnail.webp` }],
  },
  {
    id: 'product-motion', title: 'Product Motion', category: 'Motion Graphics',
    description: 'A promotional product animation made for Savari, presenting its digital licence experience.',
    cover: `${poster}/product-motion.webp`,
    media: [{ id: 'product-motion-video', type: 'video', title: 'Product motion film', category: 'Motion Graphics', src: 'https://res.cloudinary.com/ghmgpvvn/video/upload/v1791546163/Savari_Promo_Video.mp4', poster: `${poster}/product-motion.webp` }],
  },
  {
    id: 'cic-nepal', title: 'CIC Nepal', category: 'Brand & Digital', company: 'Cosmic Innovation Center',
    description: 'Brand presentations and service booklets for Cosmic Innovation Center.',
    cover: `${brand}/document.webp`,
    media: [
      { type: 'photo', title: 'CIC brand presentation', category: 'Branding', src: `${brand}/document.webp` },
      { type: 'photo', title: 'CIC service booklet', category: 'Branding', src: `${brand}/document2.webp` },
    ],
  },
  {
    id: 'decora', title: 'Decora', category: 'Brand & Digital', company: 'Decora',
    description: 'Visual identity and digital product mockups for Decora.',
    cover: `${brand}/mockup5.webp`,
    media: [
      { type: 'photo', title: 'Decora mobile experience', category: 'Digital', src: `${brand}/mockup5.webp` },
      { type: 'photo', title: 'Decora identity card', category: 'Branding', src: `${brand}/mockup23.webp` },
      { type: 'photo', title: 'Decora card detail', category: 'Branding', src: `${brand}/mockup4-medium.webp` },
      { type: 'photo', title: 'Decora product screen', category: 'Digital', src: `${brand}/document0.webp` },
    ],
  },
  {
    id: 'cosmic-design', title: 'Cosmic Group', category: 'Graphic Design', company: 'Cosmic Group',
    description: 'A collection of campaign and social graphics for Cosmic Group.',
    cover: `${design}/162.webp`,
    media: [
      ['dashain-greeting', 'Dashain greeting'], ['dashain-puja', 'Dashain puja design'],
      ['162', 'Anniversary graphic'], ['158', 'Cricket congratulations'],
      ['17', 'Motivational graphic'], ['tihar', 'Tihar greeting'],
      ['25', 'New year graphic'], ['79', 'Hiring graphic'],
      ['92', 'Tihar campaign'], ['146', 'CIC opening graphic'],
    ].map(([file, title]) => ({ type: 'photo', title, category: 'Graphic Design', src: `${design}/${file}.webp` })),
  },

  {
    id: 'cosmic-workplace-branding', title: 'Cosmic Electrical workplace branding', category: 'Brand & Digital', company: 'Cosmic Electrical',
    description: 'Corporate signage presenting Cosmic Electrical’s values, quality policy, growth process, mission, and vision.',
    cover: `${brand}/cosmic-dna-lobby.webp`,
    media: [
      { type: 'photo', title: 'Cosmic DNA lobby sign', category: 'Branding', src: `${brand}/cosmic-dna-lobby.webp`, aspectRatio: 0.75 },
      { type: 'photo', title: 'Cosmic Electrical quality policy', category: 'Branding', src: `${brand}/cosmic-quality-policy.webp`, aspectRatio: 0.75 },
      { type: 'photo', title: 'Cosmic Electrical values wall', category: 'Branding', src: `${brand}/cosmic-values-wall.webp`, aspectRatio: 1.3333333333333333 },
      { type: 'photo', title: 'Cosmic Way growth workspace', category: 'Branding', src: `${brand}/cosmic-growth-workspace.webp`, aspectRatio: 0.75 },
      { type: 'photo', title: 'Cosmic Electrical mission and vision', category: 'Branding', src: `${brand}/cosmic-mission-vision.webp`, aspectRatio: 1.3333333333333333 },
    ],
  },

  {
    id: 'savari-ui', title: 'Savari', category: 'Brand & Digital', company: 'Savari',
    description: 'Digital driving licence and dashboard interface concepts for Savari.',
    cover: `${brand}/macbook-mockup-3.webp`,
    media: [
      { type: 'photo', title: 'Savari driving licence interface', category: 'Digital', src: `${brand}/macbook-mockup-3.webp` },
      { type: 'photo', title: 'Savari dashboard mockup', category: 'Digital', src: `${brand}/macbook-mockup-10.webp` },
    ],
  },
];

// Public work verified against the linked live site and GitHub repositories.
export const corporateFilms = [
  ['_rSA6XdkSKk', 'Celebrating 25 years of Excellence | Cosmic Electrical'],
  ['Q9tsnL9auzA', 'A Gala of Gratitude: Celebrating Projects and Partnerships at Cosmic Electrical 🎉'],
  ['jH0ymoImYpc', 'Cosmic Electrical Limited Proves 24 Years of Commitment to Quality.'],
  ['KXSBv_oYkHo', 'Mahesh Mahato,MD Cosmic Electrical Limited'],
  ['Bd_L1rkCnG4', 'Cosmic Electrical - Official Trailer'],
].map(([youtubeId, title]) => ({
  id: `corporate-${youtubeId}`,
  title,
  category: 'Corporate Film',
  company: 'Cosmic Group',
  description: 'Corporate video work by Aashish Mahato, Creative Head at Cosmic Group.',
  cover: `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`,
  media: [{ id: youtubeId, type: 'youtube', youtubeId, title }],
}));

// Display travel films first, followed by the showreel and corporate films.
export const filmProjects = [
  featuredProjects.find(project => project.id === 'manang-film'),
  featuredProjects.find(project => project.id === 'mustang-film'),
  { id: 'showreel', title: 'Current showreel', category: 'Film', description: 'A selection of my video projects.', cover: heroReel.poster, media: [heroReel] },
  ...corporateFilms,
];

export const webProjects = [
  {
    id: 'cosmic-electrical-web', cover: '/media/web/cosmic-homepage.webp', title: 'Cosmic Electrical', category: 'Client website',
    description: 'A website for Cosmic Electrical Limited, presenting its transmission, distribution, substation, and electrification work.',
    liveUrl: 'https://cosmic-electrical-six.vercel.app/',
    mark: `${logo}/cosmic-electrical.webp`,
    theme: 'cosmic',
  },
  {
    id: 'unisync-web', cover: '/media/web/unisync-dashboard.webp', title: 'UniSync', category: 'Student dashboard',
    description: 'A responsive React dashboard for college notices, events, payments, documents, and a student assistant.',
    liveUrl: 'https://unisync-dun.vercel.app/',
    repoUrl: 'https://github.com/aashishmahato12/UniSync',
    theme: 'unisync',
  },
  {
    id: 'portfolio-web', cover: '/media/web/portfolio-website.webp', title: 'Aashish Portfolio', category: 'Creative portfolio',
    description: 'A responsive portfolio bringing film, photography, design, and code into one experience.',
    liveUrl: 'https://aashish-mahato.com.np/',
    repoUrl: 'https://github.com/aashishmahato12/Aashish-Portfolio',
    theme: 'portfolio',
  },

];

export const galleryMedia = [
  heroReel,
  { id: 'prayer-flags', type: 'photo', title: 'Prayer flags', category: 'Photography', src: `${photo}/tree-final-27.webp` },
  featuredProjects[0].media[0],
  { id: 'evening-sky', type: 'photo', title: 'Evening sky', category: 'Photography', src: `${photo}/sun-set-21.webp` },
  featuredProjects[1].media[0],
  { id: 'boudhanath', type: 'photo', title: 'Boudhanath', category: 'Photography', src: `${photo}/tree-final-26.webp` },
  featuredProjects[2].media[0],
  { id: 'under-the-canopy', type: 'photo', title: 'Under the canopy', category: 'Photography', src: `${photo}/6934.webp` },
  { id: 'street-portrait', type: 'photo', title: 'Street portrait', category: 'Photography', src: `${photo}/sun-set-3.webp` },
  { id: 'floral-study', type: 'photo', title: 'Floral study', category: 'Photography', src: `${photo}/tree-final-16.webp` },
  { id: 'portrait-study', type: 'photo', title: 'Portrait study', category: 'Photography', src: `${photo}/tree-final-18.webp` },
  { id: 'friends-outdoors', type: 'photo', title: 'Friends outdoors', category: 'Photography', src: `${photo}/tree-final-117.webp` },
  { id: 'birds-above-the-city', type: 'photo', title: 'Birds above the city', category: 'Photography', src: `${photo}/tree-final-28.webp` },
  { id: 'small-bird', type: 'photo', title: 'Small bird', category: 'Photography', src: `${photo}/tree-final-5.webp` },
];

export const collaborators = [
  { name: 'Dream Chaser', logo: `${logo}/dream-chaser.jpg`, color: '#171717' },
  { name: 'Fintasy', logo: `${logo}/fintasy.webp`, color: '#e87060', ink: '#161915' },
  { name: 'Cosmic Innovation Center', logo: `${logo}/cic.webp`, color: '#0868b8' },
  { name: 'Decora', logo: `${logo}/decora.webp`, color: '#167a2b' },
  { name: 'Kyros', logo: `${logo}/kyros.webp`, color: '#171717' },
  { name: "Herman's Bakes", logo: `${logo}/hermans-bakes.webp`, color: '#8b2226' },
  { name: 'Cosmic Capital', logo: `${logo}/cosmic-capital.webp`, color: '#1b5b9a' },
  { name: 'Savari', logo: `${logo}/savari.webp`, color: '#1348dd' },
  { name: 'OGKICKS', logo: `${logo}/ogkicks.webp`, color: '#171717' },
  { name: 'Cosmic Group', logo: `${logo}/cosmic-group.webp`, color: '#cf1b2a' },
  { name: 'Cosmic Electrical', logo: `${logo}/cosmic-electrical.webp`, color: '#cf1b2a' },
  { name: 'Cosmic Foundation', logo: `${logo}/cosmic-foundation.webp`, color: '#075120' },
  { name: 'Cosmic Infra', logo: `${logo}/cosmic-infra.webp`, color: '#cf1b2a' },
];
