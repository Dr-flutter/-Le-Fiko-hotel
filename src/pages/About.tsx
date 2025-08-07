import React from 'react';
import Layout from '@/components/layout/Layout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Users, Award, Heart, Clock, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import hotelExterior from '@/assets/hotel-exterior.jpg';
import hotelLobby from '@/assets/hotel-lobby.jpg';

const About = () => {
  const stats = [
    { icon: <Users className="w-6 h-6" />, label: "Chambres", value: "35+" },
    { icon: <Clock className="w-6 h-6" />, label: "Service 24h/24", value: "7j/7" },
    { icon: <Award className="w-6 h-6" />, label: "Années d'expérience", value: "15+" },
    { icon: <Heart className="w-6 h-6" />, label: "Clients satisfaits", value: "10K+" },
  ];

  const values = [
    {
      title: "Excellence",
      description: "Nous nous engageons à offrir un service de qualité supérieure à chaque instant."
    },
    {
      title: "Authenticité",
      description: "Nous célébrons la richesse culturelle camerounaise dans chaque détail."
    },
    {
      title: "Hospitalité", 
      description: "L'accueil chaleureux africain est au cœur de notre philosophie."
    },
    {
      title: "Innovation",
      description: "Nous allions tradition et modernité pour une expérience unique."
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-hero text-background">
        <div className="absolute inset-0 bg-gradient-overlay opacity-80"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-luxury font-bold mb-6 animate-fade-in-up">
              À propos de l'Hôtel Le Fiko
            </h1>
            <p className="text-xl md:text-2xl text-background/90 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              Une histoire d'hospitalité africaine et d'excellence moderne au cœur de Douala
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-luxury font-bold text-foreground mb-6">
                  Notre Histoire
                </h2>
                <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                  <p>
                    Fondé avec la vision de créer un havre de paix au cœur de la métropole économique 
                    du Cameroun, l'Hôtel Le Fiko s'est établi comme une référence de l'hôtellerie de 
                    qualité à Douala.
                  </p>
                  <p>
                    Situé stratégiquement dans le quartier de Bassa, notre établissement combine 
                    l'authenticité de l'hospitalité africaine avec les standards internationaux du 
                    confort moderne. Chaque détail a été pensé pour offrir à nos hôtes une expérience 
                    mémorable.
                  </p>
                  <p>
                    Avec plus de 35 chambres élégamment aménagées et une équipe dévouée disponible 
                    24h/24, nous nous engageons à dépasser vos attentes et à faire de votre séjour 
                    un moment d'exception.
                  </p>
                </div>
              </div>

              <Button asChild size="lg" className="bg-gradient-primary hover:shadow-glow transition-all duration-300">
                <Link to="/contact">Nous contacter</Link>
              </Button>
            </div>

            <div className="relative">
              <img 
                src={hotelExterior} 
                alt="Hôtel Le Fiko - Extérieur" 
                className="w-full h-[500px] object-cover rounded-2xl shadow-luxury"
              />
              <div className="absolute -bottom-6 -left-6 bg-background rounded-xl shadow-luxury p-6">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-8 h-8 text-primary" />
                  <div>
                    <div className="font-semibold text-foreground">Douala, Cameroun</div>
                    <div className="text-sm text-muted-foreground">Quartier Bassa - PK8</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary rounded-full text-primary mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl font-luxury font-bold mb-2">{stat.value}</div>
                <div className="text-primary-glow">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-luxury font-bold text-foreground mb-6">
              Nos Valeurs
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Des principes qui guident chaque aspect de notre service et définissent l'expérience Le Fiko.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="group hover:shadow-luxury transition-all duration-300 transform hover:-translate-y-2">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Globe className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img 
                src={hotelLobby} 
                alt="Équipe Hôtel Le Fiko" 
                className="w-full h-[500px] object-cover rounded-2xl shadow-luxury"
              />
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-luxury font-bold text-foreground mb-6">
                  Notre Équipe
                </h2>
                <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                  <p>
                    L'excellence de l'Hôtel Le Fiko repose sur une équipe passionnée et professionnelle, 
                    formée aux plus hauts standards de l'hospitalité internationale.
                  </p>
                  <p>
                    Nos collaborateurs, fiers de leur culture camerounaise, parlent français et anglais 
                    pour mieux vous accueillir. Ils sont disponibles 24h/24 pour répondre à tous vos besoins 
                    et rendre votre séjour inoubliable.
                  </p>
                  <p>
                    De la réception au restaurant Le Lidjel, en passant par l'entretien des chambres et 
                    les services de conciergerie, chaque membre de notre équipe contribue à créer 
                    l'expérience Le Fiko.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-gradient-card rounded-lg">
                  <div className="text-2xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-muted-foreground">Service disponible</div>
                </div>
                <div className="text-center p-4 bg-gradient-card rounded-lg">
                  <div className="text-2xl font-bold text-primary">FR • EN</div>
                  <div className="text-sm text-muted-foreground">Langues parlées</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-luxury font-bold mb-6">
            Notre Emplacement
          </h2>
          <p className="text-xl text-primary-glow mb-8 max-w-3xl mx-auto">
            Idéalement situé à Douala, dans le quartier dynamique de Bassa, 
            l'Hôtel Le Fiko vous place au cœur de l'activité économique du Cameroun.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary mb-2">5 km</div>
              <div className="text-primary-glow">Aéroport de Douala</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary mb-2">2 km</div>
              <div className="text-primary-glow">Centre-ville</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary mb-2">500 m</div>
              <div className="text-primary-glow">Marché PK8</div>
            </div>
          </div>

          <Button asChild variant="secondary" size="lg">
            <Link to="/contact">Voir la carte</Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default About;