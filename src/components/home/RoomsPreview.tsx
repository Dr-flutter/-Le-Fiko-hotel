import React from 'react';
import VirtualTourIntegration from '@/components/innovation/VirtualTourIntegration';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Bed, Users, Wifi, Wind, Tv, Coffee } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import hotelRoom from '@/assets/hotel-room.jpg';

const RoomsPreview = () => {
  const { t } = useLanguage();

  const roomAmenities = [
    { icon: <Wind className="w-4 h-4" />, name: "Climatisation" },
    { icon: <Tv className="w-4 h-4" />, name: "TV écran plat" },
    { icon: <Wifi className="w-4 h-4" />, name: "Wi-Fi" },
    { icon: <Coffee className="w-4 h-4" />, name: "Minibar" },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary font-semibold text-sm tracking-wide uppercase mb-4">
            {t('rooms.title')}
          </span>
          <h2 className="text-4xl md:text-5xl font-luxury font-bold text-foreground mb-6">
            {t('rooms.subtitle')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Découvrez nos chambres élégamment aménagées, conçues pour votre confort et votre bien-être.
          </p>
        </div>

        {/* Featured Room */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Room Image */}
          <div className="relative group">
            <div className="overflow-hidden rounded-2xl shadow-luxury">
              <img 
                src={hotelRoom} 
                alt="Chambre Double - Hôtel Le Fiko" 
                className="w-full h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-overlay opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
            </div>
            
            {/* Price Badge */}
            <div className="absolute top-6 right-6 bg-gradient-primary text-primary-foreground px-4 py-2 rounded-full shadow-elegant">
              <span className="font-semibold">20 000 FCFA</span>
              <span className="text-sm opacity-90">/nuit</span>
            </div>
          </div>

          {/* Room Details */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-luxury font-bold text-foreground mb-4">
                {t('rooms.double')}
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Nos chambres doubles offrent un espace confortable et élégant avec vue sur la ville. 
                Chaque chambre dispose d'un balcon privé et de tous les équipements modernes pour un séjour inoubliable.
              </p>
            </div>

            {/* Room Features */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Bed className="w-5 h-5 text-primary" />
                </div>
                <span className="text-foreground">Lit double</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <span className="text-foreground">2 adultes</span>
              </div>
            </div>

            {/* Amenities */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">{t('rooms.amenities')}</h4>
              <div className="grid grid-cols-2 gap-3">
                {roomAmenities.map((amenity, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="text-primary">{amenity.icon}</div>
                    <span className="text-sm text-muted-foreground">{amenity.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                asChild
                size="lg" 
                className="bg-gradient-primary hover:shadow-glow transition-all duration-300 flex-1 min-h-[3rem]"
              >
                <Link to="/reservation">
                  {t('common.book_now')}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              
              <Button 
                asChild
                variant="outline" 
                size="lg"
                className="flex-1 min-h-[3rem]"
              >
                <Link to="/chambres">
                  Voir toutes les chambres
                </Link>
              </Button>

            </div>
          </div>
        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="group hover:shadow-luxury transition-all duration-300 transform hover:-translate-y-2">
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img 
                    src={hotelRoom} 
                    alt={`Chambre ${i}`}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-overlay opacity-0 group-hover:opacity-30 transition-opacity"></div>
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-lg mb-2">Chambre Double {i}</h3>
                  <p className="text-muted-foreground text-sm mb-4">Confort et élégance</p>
                    <div className="flex justify-between items-center">
                      <span className="text-primary font-bold">20 000 FCFA</span>
                      <Button asChild size="sm" variant="outline">
                        <Link to={`/chambre/${i}`}>
                          Détails
                        </Link>
                      </Button>
                    </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <VirtualTourIntegration 
  roomId="1" 
  roomName="Chambre Double Standard" 
/>
    </section>
  );
};

export default RoomsPreview;
