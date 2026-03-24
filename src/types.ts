export interface Campaign {
  id: string;
  title: string;
  description: string;
  image: string;
  goal: number;
  current: number;
  category: 'Ocean' | 'Forest' | 'Energy' | 'Community';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface ClimateStat {
  label: string;
  value: string;
  unit: string;
  trend: 'up' | 'down';
  description: string;
}
