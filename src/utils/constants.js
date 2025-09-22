// Application constants and configuration
export const COMPANY_INFO = {
  name: 'Velocity Freight Logistics',
  email: 'info@velocityfreightlogistics.help',
  phone: '+1 (380) 254-1883',
  address: {
    street: '7300 Alum Creek Drive, Suite L12',
    city: 'Columbus',
    state: 'OH',
    zip: '43217',
    country: 'United States'
  },
  hours: {
    weekdays: 'Mon - Fri: 8:00 AM - 6:00 PM',
    saturday: 'Sat: 9:00 AM - 4:00 PM'
  }
};

export const SOCIAL_LINKS = {
  facebook: 'https://facebook.com',
  twitter: 'https://twitter.com',
  instagram: 'https://instagram.com',
  linkedin: 'https://linkedin.com'
};

export const SERVICES = [
  {
    title: "Freight Shipping",
    description: "Reliable ground transportation for all your cargo needs",
    icon: "🚛"
  },
  {
    title: "Air Cargo",
    description: "Fast international shipping by air for urgent deliveries",
    icon: "✈️"
  },
  {
    title: "Sea Cargo",
    description: "Cost-effective ocean freight for large shipments",
    icon: "🚢"
  },
  {
    title: "Warehousing",
    description: "Secure storage solutions with inventory management",
    icon: "🏢"
  },
  {
    title: "Express Delivery",
    description: "Same-day and next-day delivery services",
    icon: "⚡"
  }
];

export const TESTIMONIALS = [
  {
    name: "Sarah Johnson",
    company: "TechCorp Solutions",
    text: "Velocity has been our logistics partner for 3 years. Their reliability and customer service are unmatched.",
    rating: 5,
    avatar: "👩‍💼"
  },
  {
    name: "Michael Chen",
    company: "Global Manufacturing Inc.",
    text: "Fast delivery times and excellent tracking system. Highly recommended for international shipping.",
    rating: 5,
    avatar: "👨‍💼"
  },
  {
    name: "Emily Rodriguez",
    company: "Retail Dynamics",
    text: "Their warehousing solutions have streamlined our entire supply chain. Fantastic service!",
    rating: 5,
    avatar: "👩‍💻"
  }
];

export const STATS = [
  { value: "150+", label: "Countries Served", color: "orange" },
  { value: "1M+", label: "Shipments Delivered", color: "teal" },
  { value: "99.8%", label: "On-Time Delivery", color: "blue" }
];

export const ANIMATION_TYPES = {
  HERO: 'hero',
  ABOUT: 'about'
};
