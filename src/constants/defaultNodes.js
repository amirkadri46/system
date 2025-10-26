export const DEFAULT_NODES = {
  root: {
    id: 'root',
    title: 'Your Digital Empire',
    x: 600,
    y: 100,
    children: ['websites', 'ai-automation', 'video-graphics', 'personal-brand'],
    priority: 'critical'
  },
  websites: {
    id: 'websites',
    title: 'Website Development',
    subtitle: '25% Focus | ₹8-15k',
    x: 200,
    y: 300,
    children: ['web-packages', 'web-delivery'],
    priority: 'high'
  },
  'web-packages': {
    id: 'web-packages',
    title: 'Packages',
    subtitle: 'Starter, Pro, Premium',
    x: 100,
    y: 500,
    children: [],
    priority: 'medium'
  },
  'web-delivery': {
    id: 'web-delivery',
    title: 'Delivery',
    subtitle: '7-10 days',
    x: 300,
    y: 500,
    children: [],
    priority: 'medium'
  },
  'ai-automation': {
    id: 'ai-automation',
    title: 'AI Voice Automation',
    subtitle: '30% Focus | Colom',
    x: 500,
    y: 300,
    children: ['colom-system'],
    priority: 'high'
  },
  'colom-system': {
    id: 'colom-system',
    title: 'Colom System',
    subtitle: 'Custom voice agents',
    x: 500,
    y: 500,
    children: [],
    priority: 'medium'
  },
  'video-graphics': {
    id: 'video-graphics',
    title: 'Video & Graphics',
    subtitle: '25% Focus | ₹5-15k',
    x: 800,
    y: 300,
    children: ['video-services'],
    priority: 'medium'
  },
  'video-services': {
    id: 'video-services',
    title: 'Services',
    subtitle: 'Product, Promo, Editing',
    x: 800,
    y: 500,
    children: [],
    priority: 'medium'
  },
  'personal-brand': {
    id: 'personal-brand',
    title: 'Personal Branding',
    subtitle: '20% Focus',
    x: 1100,
    y: 300,
    children: ['personal-content'],
    priority: 'high'
  },
  'personal-content': {
    id: 'personal-content',
    title: 'Content',
    subtitle: 'Instagram, LinkedIn, YouTube',
    x: 1100,
    y: 500,
    children: [],
    priority: 'medium'
  }
};
