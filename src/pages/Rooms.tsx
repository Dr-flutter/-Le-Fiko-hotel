import React, { useState } from 'react';
import Layout from '@/components/layout/Layout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  Bed, 
  Users, 
  Wind, 
  Tv, 
  Wifi, 
  Coffee, 
  Bath, 
  MapPin,
  Star,
  ArrowRight 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import hotelRoom from '@/assets/hotel-room.jpg';

const Rooms = () => {
  const [sortBy, setSortBy] = useState('price');
  const [filterBy, setFilterBy] = useState('all');

  const rooms = [
    {
      id: 1,
      name: "Chambre Double Standard",
      type: "double",
      price: 20000,
      capacity: 2,
      size: 25,
      image: hotelRoom,
      amenities: ["Wi-Fi", "Climatisation", "TV", "Minibar", "Balcon"],
      features: ["Lit double", "Salle de bain privée", "Vue sur la ville"],
      rating: 4.5,
      available: true
    },
    {
      id: 2,
      name: "Chambre Double Supérieure",
      type: "double",
      price: 25000,
      capacity: 2,
      size: 30,
      image: hotelRoom,
      amenities: ["Wi-Fi", "Climatisation", "TV", "Minibar", "Balcon", "Coffre-fort"],
      features: ["Lit double King", "Salle de bain avec baignoire", "Vue panoramique"],
      rating: 4.7,
      available: true
    },
    {
      id: 3,
      name: "Chambre Double Deluxe",
      type: "double",
      price: 30000,
      capacity: 2,
      size: 35,
      image: hotelRoom,
      amenities: ["Wi-Fi", "Climatisation", "TV", "Minibar", "Balcon", "Coffre-fort", "Peignoirs"],
      features: ["Lit double King", "Salon séparé", "Salle de bain de luxe"],
      rating: 4.8,
      available: true
    },
    {
      id: 4,
      name: "Suite Junior",
      type: "suite",
      price: 40000,
      capacity: 3,
      size: 45,
      image: hotelRoom,
      amenities: ["Wi-Fi", "Climatisation", "TV", "Minibar", "Balcon", "Coffre-fort", "Peignoirs", "Canapé-lit"],
      features: ["Lit double King", "Salon spacieux", "Salle de bain premium"],
      rating: 4.9,
      available: false
    }
  ];

  const amenityIcons = {
    'Wi-Fi': <Wifi className="w-4 h-4" />,
    'Climatisation': <Wind className="w-4 h-4" />,
    'TV': <Tv className="w-4 h-4" />,
    'Minibar': <Coffee className="w-4 h-4" />,
    'Balcon': <MapPin className="w-4 h-4" />,
    'Coffre-fort': <Bath className="w-4 h-4" />,
    'Peignoirs': <Bath className="w-4 h-4" />,
    'Canapé-lit': <Bed className="w-4 h-4" />
  };

  const filteredRooms = rooms.filter(room => {
    if (filterBy === 'all') return true;
    if (filterBy === 'available') return room.available;
    return room.type === filterBy;
  });

  const sortedRooms = [...filteredRooms].sort((a, b) => {
    switch (sortBy) {
      case 'price-low': return a.price - b.price;
      case 'price-high': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      case 'capacity': return b.capacity - a.capacity;
      default: return a.price - b.price;
    }
  });

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-hero text-background">
        <div className="absolute inset-0 bg-gradient-overlay opacity-80"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-luxury font-bold mb-6 animate-fade-in-up">
              Nos Chambres
            </h1>
            <p className="text-xl md:text-2xl text-background/90 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              Découvrez le confort et l'élégance dans chacune de nos chambres soigneusement aménagées
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-background border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-muted-foreground">Filtrer par:</span>
              <Select value={filterBy} onValueChange={setFilterBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes</SelectItem>
                  <SelectItem value="available">Disponibles</SelectItem>
                  <SelectItem value="double">Doubles</SelectItem>
                  <SelectItem value="suite">Suites</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-muted-foreground">Trier par:</span>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Prix" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="price-low">Prix croissant</SelectItem>
                  <SelectItem value="price-high">Prix décroissant</SelectItem>
                  <SelectItem value="rating">Note</SelectItem>
                  <SelectItem value="capacity">Capacité</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedRooms.map((room) => (
              <Card key={room.id} className="group hover:shadow-luxury transition-all duration-500 transform hover:-translate-y-2 overflow-hidden">
                <CardContent className="p-0">
                  {/* Room Image */}
                  <div className="relative">
                    <img 
                      src={room.image} 
                      alt={room.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-overlay opacity-0 group-hover:opacity-30 transition-opacity"></div>
                    
                    {/* Availability Badge */}
                    <Badge 
                      className={`absolute top-4 right-4 ${
                        room.available 
                          ? 'bg-success hover:bg-success' 
                          : 'bg-destructive hover:bg-destructive'
                      }`}
                    >
                      {room.available ? 'Disponible' : 'Occupée'}
                    </Badge>

                    {/* Rating */}
                    <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium">{room.rating}</span>
                    </div>
                  </div>

                  {/* Room Details */}
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                        {room.name}
                      </h3>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">{room.price.toLocaleString()} FCFA</div>
                        <div className="text-sm text-muted-foreground">par nuit</div>
                      </div>
                    </div>

                    {/* Room Features */}
                    <div className="grid grid-cols-3 gap-4 mb-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-2">
                        <Bed className="w-4 h-4" />
                        <span>{room.capacity} pers.</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4" />
                        <span>{room.size} m²</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4" />
                        <span>Vue ville</span>
                      </div>
                    </div>

                    {/* Amenities */}
                    <div className="mb-6">
                      <h4 className="text-sm font-medium text-foreground mb-2">Équipements</h4>
                      <div className="flex flex-wrap gap-2">
                        {room.amenities.slice(0, 4).map((amenity, index) => (
                          <div key={index} className="flex items-center space-x-1 text-xs text-muted-foreground">
                            {amenityIcons[amenity as keyof typeof amenityIcons]}
                            <span>{amenity}</span>
                          </div>
                        ))}
                        {room.amenities.length > 4 && (
                          <span className="text-xs text-primary">+{room.amenities.length - 4} autres</span>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <Button 
                        asChild
                        variant="outline" 
                        size="sm"
                        className="flex-1"
                      >
                        <Link to={`/chambre/${room.id}`}>
                          Détails
                        </Link>
                      </Button>
                      
                      <Button 
                        asChild
                        size="sm" 
                        className="flex-1 bg-gradient-primary hover:shadow-glow transition-all duration-300"
                        disabled={!room.available}
                      >
                        <Link to={`/reservation?room=${room.id}`}>
                          Réserver
                          <ArrowRight className="w-4 h-4 ml-1" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* No Results */}
          {sortedRooms.length === 0 && (
            <div className="text-center py-16">
              <div className="text-muted-foreground mb-4">Aucune chambre ne correspond à vos critères</div>
              <Button onClick={() => setFilterBy('all')} variant="outline">
                Voir toutes les chambres
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-luxury font-bold mb-4">
            Besoin d'aide pour choisir ?
          </h2>
          <p className="text-xl text-primary-glow mb-8 max-w-2xl mx-auto">
            Notre équipe est disponible 24h/24 pour vous conseiller et vous aider à trouver la chambre parfaite.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="secondary" size="lg">
              <Link to="/contact">Nous contacter</Link>
            </Button>
            
            <a 
              href="tel:+237678837595"
              className="inline-flex items-center justify-center px-6 py-3 bg-secondary text-primary rounded-lg hover:bg-secondary-light transition-colors"
            >
              Appelez-nous maintenant
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Rooms;