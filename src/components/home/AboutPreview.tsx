import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Award, Users, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import hotelLobby from '@/assets/hotel-lobby.jpg';

const AboutPreview = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: <Award className="w-6 h-6" />,
      title: "Excellence 4 étoiles",
      description: "Service de qualité supérieure"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Équipe professionnelle",
      description: "Personnel formé et dévoué"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Emplacement privilégié",
      description: "Au cœur de Douala"
    }
  ];

  return (
    <section className="py-24 bg-gradient-card">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="inline-block text-primary font-semibold text-sm tracking-wide uppercase">
                {t('about.title')}
              </span>
              <h2 className="text-4xl md:text-5xl font-luxury font-bold text-foreground">
                L'Hôtel Le Fiko
                <span className="text-primary block">Une expérience unique</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t('about.description')}
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="text-center p-6 rounded-lg bg-background shadow-card hover:shadow-elegant transition-all duration-300 group"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-full text-primary-foreground mb-4 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>

            <Button 
              asChild
              size="lg" 
              className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
            >
              <Link to="/a-propos">
                {t('common.learn_more')}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-luxury">
              <img 
                src={hotelLobby} 
                alt="Hôtel Le Fiko - Lobby" 
                className="w-full h-[600px] object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-overlay opacity-30"></div>
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -left-6 bg-background rounded-xl shadow-luxury p-6 animate-float">
              <div className="text-center">
                <div className="text-3xl font-luxury font-bold text-primary">35+</div>
                <div className="text-sm text-muted-foreground">Chambres</div>
              </div>
            </div>
            
            <div className="absolute -top-6 -right-6 bg-background rounded-xl shadow-luxury p-6 animate-float" style={{ animationDelay: '1s' }}>
              <div className="text-center">
                <div className="text-3xl font-luxury font-bold text-secondary">24/7</div>
                <div className="text-sm text-muted-foreground">Service</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;