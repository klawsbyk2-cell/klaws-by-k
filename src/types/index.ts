export type NailCategory = 'Minimal' | 'French' | 'Glam' | 'Chrome' | 'Floral' | 'Custom Designs';

export type NailShape = 'Almond' | 'Coffin' | 'Square' | 'Oval' | 'Round' | 'Stiletto';
export type NailFinish = 'Glossy' | 'Matte' | 'Shimmer' | 'Chrome';

export interface NailDesign {
  id: string;
  name: string;
  category: NailCategory;
  description: string;
  shape?: NailShape;
  finish?: NailFinish;
  image?: string;
  additionalImages?: string[];
  isAvailable?: boolean;
  featured?: boolean;
  tags: string[];
  isCustomConcept?: boolean;
  conceptBadge?: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image?: string;
  features: string[];
  customisationNotes: string[];
  enquiryMessage: string;
}

export interface AppointmentStep {
  step: number;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Press-Ons' | 'French' | 'Nail Art' | 'Floral' | 'Glam' | 'Shimmer';
  image?: string;
  aspectRatio: 'square' | 'portrait' | 'tall';
  alt: string;
  description: string;
  tags: string[];
  isAvailable?: boolean;
}
