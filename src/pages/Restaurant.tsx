import React from 'react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Clock, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import restaurantInterior from '@/assets/restaurant-interior.jpg';

const Restaurant = () => {
  return (
    <Layout>
      <section className="relative py-24 bg-gradient-hero text-background">
        <div className="absolute inset-0 bg-gradient-overlay opacity-80"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-luxury font-bold mb-6">
              Restaurant Le Lidjel
            </h1>
            <p className="text-xl md:text-2xl text-background/90 leading-relaxed">
              Savourez l'authenticité de la cuisine africaine moderne
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-luxury font-bold text-foreground mb-6">
                Une Experience Culinaire Unique
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Le Restaurant Le Lidjel vous invite à découvrir les saveurs authentiques du Cameroun 
                dans un cadre moderne et raffiné. Notre chef propose une cuisine africaine revisitée 
                avec des ingrédients frais et locaux.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>Ouvert de 6h00 à 23h00</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>Au rez-de-chaussée de l'hôtel</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <span>Réservation: +237 6 78 83 75 95</span>
                </div>
              </div>

              <Button asChild size="lg" className="bg-gradient-primary hover:shadow-glow transition-all duration-300">
                <Link to="/reservation">Réserver une table</Link>
              </Button>
            </div>

            <div className="relative">
              <img 
                src={restaurantInterior} 
                alt="Restaurant Le Lidjel" 
                className="w-full h-[500px] object-cover rounded-2xl shadow-luxury"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Restaurant;