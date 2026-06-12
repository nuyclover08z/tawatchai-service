export const CONTACT = {
  brand: "Tawatchai Service",
  phone: "+66 89 123 4567",
  phoneHref: "tel:+66891234567",
  lineId: "@siamdrive",
  lineUrl: "https://line.me/R/ti/p/@siamdrive",
  whatsapp: "+66891234567",
  whatsappUrl: "https://wa.me/66891234567",
  email: "hello@siamdrive.com",
}

export type Vehicle = {
  name: string
  category: string
  image: string
  passengers: number
  luggage: number
  features: string[]
}

export const VEHICLES: Vehicle[] = [
  {
    name: "Mercedes E-Class",
    category: "Sedan",
    image: "/images/vehicle-sedan.png",
    passengers: 3,
    luggage: 2,
    features: ["Leather seats", "Wi-Fi", "Bottled water"],
  },
  {
    name: "Toyota Fortuner",
    category: "SUV",
    image: "/images/vehicle-suv.png",
    passengers: 4,
    luggage: 4,
    features: ["All-terrain", "Panoramic roof", "USB charging"],
  },
  {
    name: "Toyota Alphard",
    category: "MPV",
    image: "/images/vehicle-mpv.png",
    passengers: 5,
    luggage: 4,
    features: ["Captain seats", "Privacy curtains", "Ambient light"],
  },
  {
    name: "Mercedes Sprinter",
    category: "VIP Van",
    image: "/images/vehicle-van.png",
    passengers: 9,
    luggage: 9,
    features: ["Reclining seats", "Onboard fridge", "Extra legroom"],
  },
  {
    name: "Grand Luxury Van",
    category: "Luxury Van",
    image: "/images/vehicle-van.png",
    passengers: 7,
    luggage: 7,
    features: ["Lounge seating", "Entertainment", "Premium audio"],
  },
]

export type Destination = {
  name: string
  description: string
  duration: string
  image: string
  span: string
}

export const DESTINATIONS: Destination[] = [
  {
    name: "Bangkok",
    description: "Temples, markets & vibrant city life.",
    duration: "Full day",
    image: "/images/dest-bangkok.png",
    span: "md:row-span-2",
  },
  {
    name: "Ayutthaya",
    description: "Ancient capital & UNESCO ruins.",
    duration: "1.5 hrs away",
    image: "/images/dest-ayutthaya.png",
    span: "",
  },
  {
    name: "Pattaya",
    description: "Beaches, islands & nightlife.",
    duration: "2 hrs away",
    image: "/images/dest-pattaya.png",
    span: "",
  },
  {
    name: "Kanchanaburi",
    description: "Waterfalls, jungle & history.",
    duration: "2.5 hrs away",
    image: "/images/dest-kanchanaburi.png",
    span: "md:row-span-2",
  },
  {
    name: "Hua Hin",
    description: "Royal seaside retreat town.",
    duration: "3 hrs away",
    image: "/images/dest-huahin.png",
    span: "",
  },
  {
    name: "Chiang Mai",
    description: "Northern mountains & temples.",
    duration: "Fly + drive",
    image: "/images/dest-chiangmai.png",
    span: "",
  },
]

export type Review = {
  name: string
  country: string
  flag: string
  route: string
  rating: number
  comment: string
}

export const REVIEWS: Review[] = [
  {
    name: "Emma Wilson",
    country: "United Kingdom",
    flag: "🇬🇧",
    route: "Bangkok → Ayutthaya",
    rating: 5,
    comment:
      "Absolutely flawless. Our driver was punctual, professional and full of local tips. The van was immaculate and so comfortable for our family.",
  },
  {
    name: "Lukas Müller",
    country: "Germany",
    flag: "🇩🇪",
    route: "Airport → Pattaya",
    rating: 5,
    comment:
      "Best transfer service I've used in Asia. Fixed price, no surprises, and a beautiful Mercedes. Highly recommended for stress-free travel.",
  },
  {
    name: "Sophie Martin",
    country: "France",
    flag: "🇫🇷",
    route: "Chiang Mai Tour",
    rating: 5,
    comment:
      "We felt safe the entire trip. Our chauffeur spoke great English and adapted the itinerary to what we wanted. A wonderful experience!",
  },
  {
    name: "James Chen",
    country: "Singapore",
    flag: "🇸🇬",
    route: "Kanchanaburi Day Trip",
    rating: 5,
    comment:
      "Booking via LINE was instant and easy. Transparent pricing and a genuinely friendly guide made our day unforgettable.",
  },
]

export const GALLERY = [
  { src: "/images/gallery-1.png", category: "Vehicles", alt: "Luxury van interior" },
  { src: "/images/dest-bangkok.png", category: "Attractions", alt: "Bangkok temples" },
  { src: "/images/gallery-2.png", category: "Experiences", alt: "Family on tour" },
  { src: "/images/vehicle-sedan.png", category: "Vehicles", alt: "Luxury sedan" },
  { src: "/images/gallery-3.png", category: "Experiences", alt: "Floating market" },
  { src: "/images/dest-chiangmai.png", category: "Attractions", alt: "Chiang Mai temple" },
  { src: "/images/gallery-4.png", category: "Experiences", alt: "Chauffeur service" },
  { src: "/images/vehicle-van.png", category: "Vehicles", alt: "VIP van" },
  { src: "/images/dest-kanchanaburi.png", category: "Attractions", alt: "Kanchanaburi waterfall" },
]
