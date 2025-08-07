import React from 'react';
import Layout from '@/components/layout/Layout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Plane, 
  Wifi, 
  Car, 
  Utensils, 
  Coffee, 
  Wind, 
  Shield, 
  Clock,
  Luggage,
  Phone,
  CreditCard,
  Users,
  MapPin,
  Tv,
  Bath,
  CheckCircle,
  Star
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const primaryServices = [
    {
      icon: <Plane className="w-12 h-12" />,
      title: "Navette Aéroport",
      description: "Service de transport vers l'aéroport international de Douala (5km)",
      details: [
        "Disponible 24h/24 sur réservation",
        "Véhicules climatisés et confortables",
        "Chauffeurs professionnels",
        "Tarif préférentiel pour nos clients"
      ],
      price: "Service payant",
      color: "bg-blue-500",
      available: true
    },
    {
      icon: <Car className="w-12 h-12" />,
      title: "Parking Privé",
      description: "Parking couvert gratuit et sécurisé sur place",
      details: [
        "35 places de parking couvertes",
        "Surveillance 24h/24",
        "Accès sécurisé par badge",
        "Emplacement pour véhicules de luxe"
      ],
      price: "Gratuit",
      color: "bg-green-500",
      available: true
    },
    {
      icon: <Utensils className="w-12 h-12" />,
      title: "Restaurant Le Lidjel",
      description: "Cuisine africaine moderne et raffinée",
      details: [
        "Petit-déjeuner continental et à la carte",
        "Spécialités camerounaises authentiques",
        "Service de 6h à 23h",
        "Terrasse avec vue panoramique"
      ],
      price: "À la carte",
      color: "bg-orange-500",
      available: true
    },
    {
      icon: <Clock className="w-12 h-12" />,
      title: "Réception 24h/24",
      description: "Service client disponible en permanence",
      details: [
        "Équipe multilingue (français/anglais)",
        "Service de conciergerie",
        "Assistance pour réservations externes",
        "Informations touristiques"
      ],
      price: "Inclus",
      color: "bg-purple-500",
      available: true
    }
  ];

  const additionalServices = [
    {
      icon: <Wifi className="w-8 h-8" />,
      title: "Wi-Fi Gratuit",
      description: "Internet haut débit dans tout l'établissement",
      included: true
    },
    {
      icon: <Wind className="w-8 h-8" />,
      title: "Climatisation",
      description: "Toutes les chambres sont climatisées",
      included: true
    },
    {
      icon: <Coffee className="w-8 h-8" />,
      title: "Bar & Café",
      description: "Boissons et collations disponibles",
      included: false
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Sécurité 24h/24",
      description: "Surveillance et sécurité en continu",
      included: true
    },
    {
      icon: <Luggage className="w-8 h-8" />,
      title: "Bagagerie",
      description: "Service de garde des bagages",
      included: true
    },
    {
      icon: <Phone className="w-8 h-8" />,
      title: "Téléphone International",
      description: "Appels internationaux depuis les chambres",
      included: false
    },
    {
      icon: <CreditCard className="w-8 h-8" />,
      title: "Service de Change",
      description: "Change de devises à la réception",
      included: true
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Organisation d'Événements",
      description: "Assistance pour événements privés",
      included: false
    }
  ];

  const roomAmenities = [
    { name: "TV écran plat", icon: <Tv className="w-5 h-5" /> },
    { name: "Salle de bain privée avec bidet", icon: <Bath className="w-5 h-5" /> },
    { name: "Articles de toilette gratuits", icon: <Bath className="w-5 h-5" /> },
    { name: "Bureau de travail", icon: <MapPin className="w-5 h-5" /> },
    { name: "Balcon avec vue sur la ville", icon: <MapPin className="w-5 h-5" /> },
    { name: "Armoire spacieuse", icon: <Luggage className="w-5 h-5" /> }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-hero text-background">
        <div className="absolute inset-0 bg-gradient-overlay opacity-80"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-luxury font-bold mb-6 animate-fade-in-up">
              Nos Services
            </h1>
            <p className="text-xl md:text-2xl text-background/90 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              Une gamme complète de services conçus pour rendre votre séjour exceptionnel
            </p>
          </div>
        </div>
      </section>

      {/* Primary Services */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-luxury font-bold text-foreground mb-6">
              Services Principaux
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Découvrez nos services phares qui font la différence de l'Hôtel Le Fiko.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {primaryServices.map((service, index) => (
              <Card key={index} className="group hover:shadow-luxury transition-all duration-500 transform hover:-translate-y-2">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-6">
                    {/* Icon */}
                    <div className={`${service.color} text-white p-4 rounded-xl group-hover:scale-110 transition-transform flex-shrink-0`}>
                      {service.icon}
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                          {service.title}
                        </h3>
                        <Badge className={service.available ? 'bg-success hover:bg-success' : 'bg-muted hover:bg-muted'}>
                          {service.available ? 'Disponible' : 'Bientôt'}
                        </Badge>
                      </div>

                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {service.description}
                      </p>

                      <ul className="space-y-2 mb-4">
                        {service.details.map((detail, idx) => (
                          <li key={idx} className="flex items-center space-x-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex items-center justify-between">
                        <span className="font-medium text-primary">{service.price}</span>
                        <Button variant="outline" size="sm">
                          En savoir plus
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-luxury font-bold text-foreground mb-6">
              Services Complémentaires
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Des services additionnels pour compléter votre expérience de séjour.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <Card key={index} className="group hover:shadow-elegant transition-all duration-300 transform hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 transition-all duration-300 ${
                    service.included 
                      ? 'bg-primary text-primary-foreground group-hover:bg-primary-light' 
                      : 'bg-muted text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground'
                  }`}>
                    {service.icon}
                  </div>
                  
                  <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm mb-3 leading-relaxed">
                    {service.description}
                  </p>

                  <Badge variant={service.included ? "default" : "secondary"} className="text-xs">
                    {service.included ? 'Inclus' : 'Payant'}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Room Amenities */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-luxury font-bold text-foreground mb-6">
                Équipements des Chambres
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Chaque chambre de l'Hôtel Le Fiko est équipée d'installations modernes 
                pour garantir votre confort et votre bien-être.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {roomAmenities.map((amenity, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 rounded-lg bg-gradient-card hover:shadow-card transition-all">
                    <div className="bg-primary/10 p-2 rounded-lg text-primary">
                      {amenity.icon}
                    </div>
                    <span className="text-foreground">{amenity.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-primary rounded-2xl p-8 text-primary-foreground">
                <div className="text-center mb-6">
                  <Star className="w-12 h-12 text-secondary mx-auto mb-4" />
                  <h3 className="text-2xl font-luxury font-bold mb-2">Service d'Exception</h3>
                  <p className="text-primary-glow">
                    Notre équipe s'engage à vous offrir une expérience de séjour mémorable
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-secondary" />
                    <span>Service disponible 24h/24</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="w-5 h-5 text-secondary" />
                    <span>Personnel multilingue</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Shield className="w-5 h-5 text-secondary" />
                    <span>Sécurité garantie</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-luxury font-bold mb-6">
            Besoin d'un Service Personnalisé ?
          </h2>
          <p className="text-xl text-primary-glow mb-8 max-w-3xl mx-auto">
            Notre équipe de conciergerie est à votre disposition pour organiser 
            des services sur mesure selon vos besoins spécifiques.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button asChild variant="secondary" size="lg">
              <Link to="/contact">
                Nous contacter
              </Link>
            </Button>
            
            <a 
              href="tel:+237678837595"
              className="inline-flex items-center justify-center px-8 py-3 bg-secondary text-primary rounded-lg hover:bg-secondary-light transition-colors font-medium"
            >
              <Phone className="w-5 h-5 mr-2" />
              +237 6 78 83 75 95
            </a>
            
            <a 
              href="https://wa.me/237678837595"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;