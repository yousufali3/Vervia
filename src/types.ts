export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Virtual Spaces' | 'Custom Solutions' | 'Interactive Designs' | 'Conceptual';
  description: string;
  detailedDescription: string;
  client: string;
  year: string;
  image: string;
  tags: string[];
  challenge: string;
  solution: string;
  stats: {
    platform: string;
    timeline: string;
    engine: string;
  };
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  text: string;
  rating: number;
  avatar: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  detailedDesc: string;
  iconName: string;
  features: string[];
  colorTheme: string; // 'cyan' | 'purple' | 'blue'
  badgeNumber: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  specialty: string;
}
