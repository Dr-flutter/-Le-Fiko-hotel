import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Plane, 
  Wifi, 
  Car, 
  Utensils, 
  Coffee, 
  Wind, 
  Shield, 
  Clock 
} from 'lucide-react';

const ServicesPreview = () => {
  const services = [
    {
      icon: <Plane className="w-8 h-8" />,
      title: "Navette Aéroport",
      description: "Service de transport vers l'aéroport de Douala (5km)",
      color: "bg-blue-500"
    },
    {
      icon: <Wifi className="w-8 h-8" />,
      title: "Wi-Fi Gratuit", 
      description: "Internet haut débit dans tout l'établissement",
      color: "bg-green-500"
    },
    {
      icon: <Car className="w-8 h-8" />,
      title: "Parking Privé",
      description: "Parking couvert gratuit et sécurisé",
      color: "bg-purple-500"
    },
    {
      icon: <Utensils className="w-8 h-8" />,
      title: "Restaurant Le Lidjel",
      description: "Cuisine africaine moderne et raffinée",
      color: "bg-orange-500"
    },
    {
      icon: <Coffee className="w-8 h-8" />,
      title: "Bar & Café",
      description: "Boissons et collations disponibles",
      color: "bg-amber-500"
    },
    {
      icon: <Wind className="w-8 h-8" />,
      title: "Climatisation",
      description: "Toutes les chambres climatisées",
      color: "bg-cyan-500"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Sécurité 24h/24",
      description: "Surveillance et sécurité en continu",
      color: "bg-red-500"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Réception 24h/24",
      description: "Service client disponible en permanence",
      color: "bg-indigo-500"
    }
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary font-semibold text-sm tracking-wide uppercase mb-4">
            Nos Services
          </span>
          <h2 className="text-4xl md:text-5xl font-luxury font-bold text-foreground mb-6">
            Excellence à votre service
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Découvrez une gamme complète de services conçus pour rendre votre séjour inoubliable.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-luxury transition-all duration-500 transform hover:-translate-y-2 bg-background border-0"
            >
              <CardContent className="p-6 text-center">
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${service.color} text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                
                {/* Content */}
                <h3 className="font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-6">
            Besoin d'informations sur nos services ?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:+237678837595" 
              className="inline-flex items-center justify-center px-6 py-3 bg-gradient-primary text-primary-foreground rounded-full hover:shadow-glow transition-all duration-300"
            >
              <Clock className="w-5 h-5 mr-2" />
              Appelez-nous 24h/24
            </a>
            <a 
              href="https://wa.me/237678837595" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;