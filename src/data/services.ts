import { ServiceCategory, AppointmentStep } from '@/types';

export const SERVICES_DATA: ServiceCategory[] = [
  {
    id: 'custom-press-ons',
    title: 'Custom Press-On Nails',
    tagline: 'Handcrafted luxury, reusable convenience',
    description: 'Custom-fitted, salon-grade press-on nail sets created with durable gel enhancements and individually hand-painted nail artistry by Kritika. Delivered ready to wear with a complete prep and application kit.',
    image: '/images/services/service-pressons.jpg',
    features: [
      'Tailored to your exact natural nail sizing and curvature',
      'High-grade, chip-resistant salon gel materials',
      'Reusable multiple times with proper care and adhesive tabs or glue',
      'Includes complimentary application prep kit and instructions',
      'Shipping available across India',
    ],
    customisationNotes: [
      'Custom nail lengths: Short, Medium, Long, Extra Long',
      'Shapes: Almond, Coffin, Square, Oval, Round, Stiletto',
      'Choose custom finishes (Glossy, Velvety Matte, Chrome, Shimmer)',
      'Reference image matching and bespoke motif creation',
    ],
    enquiryMessage: "Hi Kritika! I'd love to enquire about ordering a Custom Press-On Nail set.",
  },
  {
    id: 'in-studio-nail-services',
    title: 'In-Studio Nail Services',
    tagline: 'Professional nail enhancements & overlays',
    description: 'Experience dedicated, one-on-one nail appointments with Kritika in Ulhasnagar / Kalyan, Maharashtra. Focused on meticulous cuticle prep, durable overlays, and flawless aesthetic execution.',
    image: '/images/services/service-gel.jpg',
    features: [
      'Gentle, dry-manicure and detailed cuticle preparation',
      'Gel extensions and structured builder gel overlays',
      'Natural nail reinforcement and shape correction',
      'Durable, high-gloss salon wear engineered to last',
      'Strict hygiene and sanitized equipment standards',
    ],
    customisationNotes: [
      'Personalized shape consultation suited to your finger anatomy',
      'Strength and structure customized for active lifestyles',
      'Appointment slots confirmed directly via Instagram DM',
    ],
    enquiryMessage: "Hi Kritika! I'd love to check slot availability for an in-studio nail appointment in Ulhasnagar/Kalyan.",
  },
  {
    id: 'bespoke-nail-artistry',
    title: 'Bespoke Nail Artistry',
    tagline: 'Intricate hand-painted detail & statement accents',
    description: 'From celestial molten gold starbursts and 3D coquette bows to trending French auras and abstract swirls, every design is hand-painted personally by Kritika with precision and artistic flair.',
    image: '/images/services/service-nailart.jpg',
    features: [
      '100% hand-painted precision nail art',
      'Specialty techniques: Aura airbrushing, chrome burnishing, 3D sculpting',
      'Bridal, festive, and special event nail styling',
      'Collaborative design consultation via Instagram DM',
    ],
    customisationNotes: [
      'Share moodboards, outfit fabric samples, or color palettes',
      'Mix and match elements from past KLAWS designs',
      'Custom charm, pearl, and crystal placements available',
    ],
    enquiryMessage: "Hi Kritika! I'd love to discuss a bespoke nail art design idea for my upcoming occasion.",
  },
];

export const APPOINTMENT_STEPS: AppointmentStep[] = [
  {
    step: 1,
    title: 'Explore the Portfolio',
    description: 'Browse our collections, gallery, or Instagram profile to discover shapes, finishes, and art styles that inspire you.',
  },
  {
    step: 2,
    title: 'Choose a Design or Idea',
    description: 'Select one of our signature sets or gather your reference photos, preferred nail shape, and ideal date.',
  },
  {
    step: 3,
    title: 'Contact Kritika on Instagram',
    description: 'Send a direct message on Instagram with your design enquiry, sizing questions, or appointment request.',
  },
  {
    step: 4,
    title: 'Confirm Directly with the Artist',
    description: 'Receive custom sizing guidance, slot availability, and confirmation directly from Kritika.',
  },
];
