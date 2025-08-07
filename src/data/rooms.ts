export interface Room {
  id: number;
  name: string;
  type: string;
  price: number;
  capacity: number;
  size: number;
  bedType: string;
  images: string[];
  amenities: {
    name: string;
    included: boolean;
  }[];
  features: string[];
  description: string;
  rating: number;
  reviews: number;
  available: boolean;
}

export const roomsData: Room[] = [
  {
    id: 1,
    name: "Chambre Double Standard",
    type: "double",
    price: 20000,
    capacity: 2,
    size: 25,
    bedType: "Lit double King Size",
    images: [
      "/src/assets/hotel-room.jpg",
      "/src/assets/hotel-room.jpg",
      "/src/assets/hotel-room.jpg",
      "/src/assets/hotel-room.jpg"
    ],
    amenities: [
      { name: "Wi-Fi gratuit", included: true },
      { name: "Climatisation", included: true },
      { name: "TV écran plat", included: true },
      { name: "Minibar", included: true },
      { name: "Balcon privé", included: true },
      { name: "Salle de bain privée", included: true },
      { name: "Articles de toilette", included: true },
      { name: "Bureau de travail", included: true },
      { name: "Coffre-fort", included: false },
      { name: "Service d'étage 24h", included: true }
    ],
    features: [
      "Vue sur la ville de Douala",
      "Balcon privé avec mobilier",
      "Salle de bain avec douche et bidet",
      "Armoire spacieuse",
      "Linge de lit de qualité supérieure"
    ],
    description: "Cette chambre double élégante offre un confort optimal avec ses 25m² d'espace de vie. Dotée d'un lit King Size, elle dispose d'un balcon privé offrant une vue imprenable sur la ville de Douala. La salle de bain moderne est équipée d'une douche, d'un bidet et d'articles de toilette de qualité.",
    rating: 4.5,
    reviews: 127,
    available: true
  },
  {
    id: 2,
    name: "Suite Junior",
    type: "suite",
    price: 35000,
    capacity: 2,
    size: 35,
    bedType: "Lit King Size",
    images: [
      "/src/assets/hotel-room.jpg",
      "/src/assets/hotel-room.jpg",
      "/src/assets/hotel-room.jpg",
      "/src/assets/hotel-room.jpg"
    ],
    amenities: [
      { name: "Wi-Fi gratuit", included: true },
      { name: "Climatisation", included: true },
      { name: "TV écran plat", included: true },
      { name: "Minibar", included: true },
      { name: "Balcon privé", included: true },
      { name: "Salle de bain privée", included: true },
      { name: "Articles de toilette premium", included: true },
      { name: "Coin salon", included: true },
      { name: "Machine à café", included: true },
      { name: "Service d'étage 24h", included: true }
    ],
    features: [
      "Vue panoramique sur la ville",
      "Coin salon séparé",
      "Salle de bain avec baignoire",
      "Espace de travail dédié",
      "Accès au club lounge"
    ],
    description: "La Suite Junior offre un espace luxueux de 35m² avec un coin salon séparé et une vue panoramique sur Douala. Parfaite pour les séjours prolongés ou les occasions spéciales.",
    rating: 4.8,
    reviews: 89,
    available: true
  },
  {
    id: 3,
    name: "Suite Présidentielle",
    type: "suite",
    price: 75000,
    capacity: 4,
    size: 60,
    bedType: "Lit King Size + Canapé-lit",
    images: [
      "/src/assets/hotel-room.jpg",
      "/src/assets/hotel-room.jpg",
      "/src/assets/hotel-room.jpg",
      "/src/assets/hotel-room.jpg"
    ],
    amenities: [
      { name: "Wi-Fi gratuit", included: true },
      { name: "Climatisation", included: true },
      { name: "TV écran plat", included: true },
      { name: "Minibar premium", included: true },
      { name: "Balcon privé", included: true },
      { name: "Salle de bain privée", included: true },
      { name: "Articles de toilette de luxe", included: true },
      { name: "Salon séparé", included: true },
      { name: "Machine à café Nespresso", included: true },
      { name: "Service d'étage 24h", included: true }
    ],
    features: [
      "Vue exceptionnelle sur la baie de Douala",
      "Salon séparé avec canapé-lit",
      "Salle de bain avec baignoire et douche",
      "Espace de travail privé",
      "Accès au club lounge et services VIP"
    ],
    description: "La Suite Présidentielle représente l'ultime en matière de luxe et de confort. Avec ses 60m² d'espace, elle offre une expérience hôtelière exceptionnelle avec des services VIP et une vue imprenable.",
    rating: 4.9,
    reviews: 45,
    available: true
  }
];
