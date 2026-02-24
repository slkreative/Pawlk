// Mock data for Pawlk - Dog Walker Marketplace

export interface Walker {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  reviews: number;
  location: string;
  distance: string;
  pricePerHour: number;
  pricePerWalk: number;
  services: string[];
  bio: string;
  experience: string;
  dogSizes: string[];
  availability: string;
  verified: boolean;
  responseTime: string;
  completedWalks: number;
  badge?: string;
  gallery: string[];
  reviewsList: Review[];
}

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  dogName: string;
}

export const walkers: Walker[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah&backgroundColor=b6e3f4",
    rating: 4.9,
    reviews: 127,
    location: "Soho, London",
    distance: "0.3 km",
    pricePerHour: 18,
    pricePerWalk: 12,
    services: ["Dog Walking", "Pet Sitting", "Puppy Care", "Drop-in Visits"],
    bio: "Passionate dog lover with over 5 years of professional experience. I treat every dog like my own! I have a large, secure garden and live near Hyde Park for amazing walks.",
    experience: "5 years",
    dogSizes: ["Small", "Medium", "Large"],
    availability: "Mon-Sun, 7am-8pm",
    verified: true,
    responseTime: "Within 1 hour",
    completedWalks: 843,
    badge: "Top Rated",
    gallery: [
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1534361960057-19f4434c0b4e?w=400&h=300&fit=crop",
    ],
    reviewsList: [
      { id: "r1", author: "Emma T.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emma", rating: 5, date: "2 days ago", comment: "Sarah is absolutely amazing! My golden retriever Max adores her. She sends photos during the walk which I love!", dogName: "Max" },
      { id: "r2", author: "James K.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=james", rating: 5, date: "1 week ago", comment: "Reliable, professional, and clearly loves dogs. Highly recommend!", dogName: "Bella" },
      { id: "r3", author: "Priya M.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=priya", rating: 4, date: "2 weeks ago", comment: "Great service! Charlie came back happy and tired. Will book again.", dogName: "Charlie" },
    ]
  },
  {
    id: "2",
    name: "Mike Torres",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mike&backgroundColor=ffdfbf",
    rating: 4.8,
    reviews: 89,
    location: "Chelsea, London",
    distance: "0.7 km",
    pricePerHour: 15,
    pricePerWalk: 10,
    services: ["Dog Walking", "Dog Training", "Overnight Care"],
    bio: "Certified dog trainer and full-time dog walker. I specialise in working with energetic and reactive dogs. Your pup will come home happy, tired, and better behaved!",
    experience: "7 years",
    dogSizes: ["Medium", "Large", "Extra Large"],
    availability: "Mon-Fri, 6am-9pm",
    verified: true,
    responseTime: "Within 2 hours",
    completedWalks: 621,
    badge: "Certified Trainer",
    gallery: [
      "https://images.unsplash.com/photo-1601758125946-6ec2ef64daf8?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=400&h=300&fit=crop",
    ],
    reviewsList: [
      { id: "r4", author: "David L.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=david", rating: 5, date: "3 days ago", comment: "Mike is incredible with my reactive German Shepherd. Night and day difference in his behaviour!", dogName: "Rex" },
      { id: "r5", author: "Sophie R.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sophie", rating: 5, date: "5 days ago", comment: "Trustworthy, punctual, and my dogs are always so happy to see him.", dogName: "Luna & Duke" },
    ]
  },
  {
    id: "3",
    name: "Lily Chen",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=lily&backgroundColor=c0aede",
    rating: 5.0,
    reviews: 204,
    location: "Notting Hill, London",
    distance: "1.1 km",
    pricePerHour: 22,
    pricePerWalk: 15,
    services: ["Dog Walking", "Pet Sitting", "Puppy Care", "Dog Boarding", "Drop-in Visits"],
    bio: "Veterinary nurse with 10+ years experience. I provide the highest level of care for your furry family members. Perfect for dogs with medical needs or puppies requiring extra attention.",
    experience: "10 years",
    dogSizes: ["Small", "Medium"],
    availability: "Mon-Sun, 8am-7pm",
    verified: true,
    responseTime: "Within 30 minutes",
    completedWalks: 1204,
    badge: "Vet Nurse",
    gallery: [
      "https://images.unsplash.com/photo-1560743641-3914f2c45636?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop",
    ],
    reviewsList: [
      { id: "r6", author: "Anna W.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=anna", rating: 5, date: "1 day ago", comment: "Lily is a godsend for my elderly dog who needs medication. So professional and caring!", dogName: "Mochi" },
      { id: "r7", author: "Tom B.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=tom", rating: 5, date: "4 days ago", comment: "Best walker in London! She noticed my puppy had an ear infection before I did. Incredible.", dogName: "Peanut" },
    ]
  },
  {
    id: "4",
    name: "Carlos Rivera",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=carlos&backgroundColor=d1f0d1",
    rating: 4.7,
    reviews: 56,
    location: "Hackney, London",
    distance: "1.8 km",
    pricePerHour: 12,
    pricePerWalk: 8,
    services: ["Dog Walking", "Drop-in Visits"],
    bio: "Dog enthusiast and part-time walker. I love exploring new parks and trails with dogs. My route includes Hackney Marshes and Victoria Park for great outdoor adventures!",
    experience: "2 years",
    dogSizes: ["Small", "Medium", "Large"],
    availability: "Weekends, Mon/Wed/Fri 9am-5pm",
    verified: false,
    responseTime: "Within 4 hours",
    completedWalks: 178,
    gallery: [
      "https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1601758065893-25c11bde91f8?w=400&h=300&fit=crop",
    ],
    reviewsList: [
      { id: "r8", author: "Fiona H.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=fiona", rating: 5, date: "1 week ago", comment: "Carlos is great with my energetic Lab. Always on time and great value!", dogName: "Bruno" },
    ]
  },
  {
    id: "5",
    name: "Amara Osei",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=amara&backgroundColor=ffd5dc",
    rating: 4.9,
    reviews: 143,
    location: "Islington, London",
    distance: "2.1 km",
    pricePerHour: 20,
    pricePerWalk: 13,
    services: ["Dog Walking", "Pet Sitting", "Dog Boarding", "Puppy Care"],
    bio: "I've been rescuing and fostering dogs for 8 years. I have a deep understanding of dog behaviour and body language. My cosy home is a home away from home for your pup!",
    experience: "8 years",
    dogSizes: ["Small", "Medium"],
    availability: "Mon-Sun, 7am-9pm",
    verified: true,
    responseTime: "Within 1 hour",
    completedWalks: 967,
    badge: "Rescue Expert",
    gallery: [
      "https://images.unsplash.com/photo-1568393691622-c7ba131d63b4?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&h=300&fit=crop",
    ],
    reviewsList: [
      { id: "r9", author: "Rachel G.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=rachel", rating: 5, date: "2 days ago", comment: "Amara is wonderful. My rescue dog is usually very anxious but she loves going to Amara's!", dogName: "Ziggy" },
    ]
  },
  {
    id: "6",
    name: "Oliver Grant",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=oliver&backgroundColor=b6e3f4",
    rating: 4.6,
    reviews: 71,
    location: "Brixton, London",
    distance: "2.5 km",
    pricePerHour: 14,
    pricePerWalk: 9,
    services: ["Dog Walking", "Drop-in Visits", "Pet Sitting"],
    bio: "Former zookeeper with a passion for all animals. Now dedicated full-time to making dogs happy. I take small groups of maximum 3 dogs for personalised attention.",
    experience: "4 years",
    dogSizes: ["Small", "Medium", "Large", "Extra Large"],
    availability: "Mon-Sat, 8am-6pm",
    verified: true,
    responseTime: "Within 3 hours",
    completedWalks: 312,
    gallery: [
      "https://images.unsplash.com/photo-1507146426996-ef05306b995a?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1534361960057-19f4434c0b4e?w=400&h=300&fit=crop",
    ],
    reviewsList: [
      { id: "r10", author: "Nat P.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=nat", rating: 4, date: "3 weeks ago", comment: "Oliver is really great! Very knowledgeable about dogs. My St Bernard loves him.", dogName: "Bernard" },
    ]
  }
];

export const services = [
  { id: "walking", name: "Dog Walking", icon: "🦮", description: "30-60 min group or solo walks", from: 8 },
  { id: "sitting", name: "Pet Sitting", icon: "🏡", description: "In-home care while you're away", from: 15 },
  { id: "boarding", name: "Dog Boarding", icon: "🛏️", description: "Overnight stays at walker's home", from: 25 },
  { id: "daycare", name: "Doggy Daycare", icon: "☀️", description: "Full-day care and play", from: 20 },
  { id: "training", name: "Dog Training", icon: "🎓", description: "Basic to advanced training sessions", from: 30 },
  { id: "dropin", name: "Drop-in Visits", icon: "🚪", description: "Quick check-in at your home", from: 10 },
];

export const testimonials = [
  { name: "Emma Thompson", location: "Kensington", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emma2&backgroundColor=b6e3f4", rating: 5, text: "Pawlk changed our lives! Max gets his daily walks even when I'm stuck at the office. The GPS tracking is brilliant!" },
  { name: "James Patel", location: "Shoreditch", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=james2&backgroundColor=ffdfbf", rating: 5, text: "Found an amazing walker for my two dogs. She sends cute photos and they always come back happy and tired!" },
  { name: "Sophie Williams", location: "Richmond", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sophie2&backgroundColor=c0aede", rating: 5, text: "Super easy to use, walkers are all vetted, and the booking system is seamless. Highly recommend Pawlk!" },
];
