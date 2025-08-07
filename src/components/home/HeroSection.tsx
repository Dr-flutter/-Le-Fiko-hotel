import React, { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import hotelExterior from '@/assets/hotel-exterior.jpg';

const HeroSection = () => {
  const { t } = useLanguage();
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        parallaxRef.current.style.transform = `translateY(${rate}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden bg-gradient-hero mt-[25px]">
      {/* Background Image with Parallax */}
      <div 
        ref={parallaxRef}
        className="absolute inset-0 w-full h-[120%] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${hotelExterior})` }}
      >
        <div className="absolute inset-0 bg-gradient-overlay"></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-glow/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-background">
            {/* Video Play Button */}
            <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <Button 
                variant="ghost" 
                size="lg"
                className="rounded-full bg-background/10 backdrop-blur-md border-2 border-background/30 hover:bg-background/20 text-background hover:text-background"
              >
                <Play className="w-6 h-6 mr-2" />
                Découvrir en vidéo
              </Button>
            </div>

            {/* Main Title */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-luxury font-bold mb-6 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              {t('hero.title')}
            </h1>

            {/* Subtitle */}
            <h2 className="text-2xl md:text-3xl font-elegant font-light mb-6 text-background/90 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              {t('hero.subtitle')}
            </h2>

            {/* Description */}
            <p className="text-lg md:text-xl text-background/80 mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
              {t('hero.description')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-in-up" style={{ animationDelay: '1s' }}>
              <Button 
                asChild
                size="lg" 
                className="bg-gradient-primary hover:shadow-glow transition-all duration-500 text-lg px-8 py-4 rounded-full animate-pulse-glow"
              >
                <Link to="/reservation">
                  {t('hero.cta')}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              
              <Button 
                asChild
                variant="outline" 
                size="lg"
                className="border-2 border-background text-primary hover:bg-background hover:text-primary text-lg px-8 py-4 rounded-full backdrop-blur-md"
              >
                <Link to="/services">
                  {t('hero.discover')}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-background animate-bounce">
        <div className="flex flex-col items-center">
          <span className="text-sm mb-2 font-elegant">Scroll</span>
          <div className="w-6 h-10 border-2 border-background rounded-full flex justify-center">
            <div className="w-1 h-3 bg-background rounded-full animate-bounce mt-2"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
