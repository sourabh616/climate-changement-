import { Campaign, Testimonial, ClimateStat } from './types';

export const CAMPAIGNS: Campaign[] = [
  {
    id: '1',
    title: 'Global Reforestation Initiative',
    description: 'Planting 1 million trees across devastated rainforests to restore biodiversity.',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800',
    goal: 1000000,
    current: 654320,
    category: 'Forest'
  },
  {
    id: '2',
    title: 'Ocean Plastic Cleanup',
    description: 'Deploying advanced filtration systems to remove microplastics from our oceans.',
    image: 'https://images.unsplash.com/photo-1621451537084-482c73073a0f?auto=format&fit=crop&q=80&w=800',
    goal: 500000,
    current: 210500,
    category: 'Ocean'
  },
  {
    id: '3',
    title: 'Solar for Schools',
    description: 'Providing clean, renewable energy to underprivileged schools worldwide.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=800',
    goal: 250000,
    current: 185000,
    category: 'Energy'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'Environmental Scientist',
    content: 'EcoAction provides the most transparent and impactful way for individuals to contribute to real climate solutions.',
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    id: '2',
    name: 'David Chen',
    role: 'Community Organizer',
    content: 'The local initiatives supported here have transformed our neighborhood\'s green space. Truly inspiring.',
    avatar: 'https://i.pravatar.cc/150?u=david'
  }
];

export const CLIMATE_STATS: ClimateStat[] = [
  {
    label: 'CO2 Concentration',
    value: '421',
    unit: 'ppm',
    trend: 'up',
    description: 'Highest in 3 million years'
  },
  {
    label: 'Global Temp Rise',
    value: '1.2',
    unit: '°C',
    trend: 'up',
    description: 'Since pre-industrial era'
  },
  {
    label: 'Arctic Ice Minimum',
    value: '12.6',
    unit: '%',
    trend: 'down',
    description: 'Decrease per decade'
  }
];
