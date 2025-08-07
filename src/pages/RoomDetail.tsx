import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  ArrowLeft, 
  ArrowRight, 
  Calendar as CalendarIcon, 
  Users, 
  Bed, 
  Bath, 
  Wind, 
  Tv, 
  Wifi, 
  Coffee, 
  MapPin, 
  Star,
  Check,
  X
} from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import hotelRoom from '@/assets/hotel-room.jpg';

const RoomDetail = () => {
  const { id } = useParams();
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [guests, setGuests] = useState('2');
  const [nights, setNights] = useState(1);

  const room = {
    id: parseInt(id || '1'),
    name: "Chambre Double Standard",
    type: "double",
    price: 20000,
    capacity: 2,
    size: 25,
    bedType: "Lit double King Size",
    images: [hotelRoom, hotelRoom, hotelRoom, hotelRoom],
    amenities: [
      { name: "Wi-Fi gratuit", icon: <Wifi className="w-5 h-5" />, included: true },
      { name: "Climatisation", icon: <Wind className="w-5 h-5" />, included: true },
      { name: "TV écran plat", icon: <Tv className="w-5 h-5" />, included: true },
      { name: "Minibar", icon: <Coffee className="w-5 h-5" />, included: true },
      { name: "Balcon privé", icon: <MapPin className="w-5 h-5" />, included: true },
      { name: "Salle de bain privée", icon: <Bath className="w-5 h-5" />, included: true },
      { name: "Articles de toilette", icon: <Bath className="w-5 h-5" />, included: true },
      { name: "Bureau de travail", icon: <Bath className="w-5 h-5" />, included: true },
      { name: "Coffre-fort", icon: <Bath className="w-5 h-5" />, included: false },
      { name: "Service d'étage 24h", icon: <Bath className="w-5 h-5" />, included: true }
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
  };

  const totalPrice = room.price * nights;

  const calculateNights = () => {
    if (checkIn && checkOut) {
      const timeDiff = checkOut.getTime() - checkIn.getTime();
      const nightCount = Math.ceil(timeDiff / (1000 * 3600 * 24));
      setNights(nightCount > 0 ? nightCount : 1);
    }
  };

  React.useEffect(() => {
    calculateNights();
  }, [checkIn, checkOut]);

  return (
    <Layout>
      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-muted-foreground hover:text-primary">Accueil</Link>
            <span className="text-muted-foreground">/</span>
            <Link to="/chambres" className="text-muted-foreground hover:text-primary">Chambres</Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">{room.name}</span>
          </div>
        </div>
      </div>

      <section className="py-8">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Button asChild variant="ghost" className="mb-6">
            <Link to="/chambres">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour aux chambres
            </Link>
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Room Content */}
            <div className="lg:col-span-2">
              {/* Room Header */}
              <div className="mb-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h1 className="text-4xl font-luxury font-bold text-foreground mb-2">
                      {room.name}
                    </h1>
                    <div className="flex items-center space-x-4 text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span>{room.rating} ({room.reviews} avis)</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4" />
                        <span>{room.capacity} personnes max</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>{room.size} m²</span>
                      </div>
                    </div>
                  </div>
                  <Badge className={room.available ? 'bg-success hover:bg-success' : 'bg-destructive hover:bg-destructive'}>
                    {room.available ? 'Disponible' : 'Occupée'}
                  </Badge>
                </div>
              </div>

              {/* Room Images */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <img 
                  src={room.images[0]} 
                  alt={room.name}
                  className="w-full h-80 object-cover rounded-lg shadow-card"
                />
                <div className="grid grid-rows-2 gap-4">
                  <img 
                    src={room.images[1]} 
                    alt={`${room.name} - Vue 2`}
                    className="w-full h-38 object-cover rounded-lg shadow-card"
                  />
                  <img 
                    src={room.images[2]} 
                    alt={`${room.name} - Vue 3`}
                    className="w-full h-38 object-cover rounded-lg shadow-card"
                  />
                </div>
              </div>

              {/* Room Description */}
              <div className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Description</h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {room.description}
                </p>
              </div>

              {/* Room Features */}
              <div className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Caractéristiques</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Bed className="w-5 h-5 text-primary" />
                      <span>{room.bedType}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Users className="w-5 h-5 text-primary" />
                      <span>Capacité: {room.capacity} adultes</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-5 h-5 text-primary" />
                      <span>Surface: {room.size} m²</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {room.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-success" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Amenities */}
              <div className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Équipements et Services</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {room.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${amenity.included ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground'}`}>
                        {amenity.included ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                      </div>
                      <span className={amenity.included ? 'text-foreground' : 'text-muted-foreground line-through'}>
                        {amenity.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Booking Card */}
            <div className="lg:col-span-1">
              <Card className="sticky top-8 shadow-luxury">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <div className="text-3xl font-bold text-primary">{room.price.toLocaleString()} FCFA</div>
                    <div className="text-sm text-muted-foreground">par nuit</div>
                  </div>

                  <div className="space-y-4">
                    {/* Date Selection */}
                    <div className="grid grid-cols-2 gap-2">
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="justify-start text-left font-normal">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {checkIn ? format(checkIn, "dd MMM", { locale: fr }) : "Arrivée"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={checkIn}
                            onSelect={setCheckIn}
                            disabled={(date) => date < new Date()}
                            initialFocus
                            className="p-3 pointer-events-auto"
                          />
                        </PopoverContent>
                      </Popover>

                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="justify-start text-left font-normal">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {checkOut ? format(checkOut, "dd MMM", { locale: fr }) : "Départ"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={checkOut}
                            onSelect={setCheckOut}
                            disabled={(date) => date <= (checkIn || new Date())}
                            initialFocus
                            className="p-3 pointer-events-auto"
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    {/* Guests Selection */}
                    <Select value={guests} onValueChange={setGuests}>
                      <SelectTrigger>
                        <div className="flex items-center">
                          <Users className="mr-2 h-4 w-4" />
                          <SelectValue placeholder="Nombre de personnes" />
                        </div>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 adulte</SelectItem>
                        <SelectItem value="2">2 adultes</SelectItem>
                      </SelectContent>
                    </Select>

                    {/* Price Calculation */}
                    {checkIn && checkOut && (
                      <div className="space-y-2 p-4 bg-muted/30 rounded-lg">
                        <div className="flex justify-between text-sm">
                          <span>{room.price.toLocaleString()} FCFA x {nights} nuit{nights > 1 ? 's' : ''}</span>
                          <span>{totalPrice.toLocaleString()} FCFA</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Taxes et frais</span>
                          <span>Inclus</span>
                        </div>
                        <div className="border-t pt-2 flex justify-between font-semibold">
                          <span>Total</span>
                          <span className="text-primary">{totalPrice.toLocaleString()} FCFA</span>
                        </div>
                      </div>
                    )}

                    {/* Booking Button */}
                    <Button 
                      asChild
                      className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300"
                      size="lg"
                      disabled={!room.available || !checkIn || !checkOut}
                    >
                      <Link to={`/reservation?room=${room.id}&checkin=${checkIn?.toISOString()}&checkout=${checkOut?.toISOString()}&guests=${guests}`}>
                        Réserver maintenant
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Link>
                    </Button>

                    <div className="text-center text-sm text-muted-foreground">
                      Annulation gratuite jusqu'à 24h avant l'arrivée
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Card */}
              <Card className="mt-6 shadow-card">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold mb-4">Besoin d'aide ?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Notre équipe est disponible 24h/24 pour vous assister
                  </p>
                  <div className="space-y-2">
                    <a 
                      href="tel:+237678837595"
                      className="block w-full bg-primary text-primary-foreground py-2 rounded-lg hover:bg-primary-light transition-colors"
                    >
                      Appeler maintenant
                    </a>
                    <a 
                      href="https://wa.me/237678837595"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-colors"
                    >
                      WhatsApp
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default RoomDetail;