import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: t('nav.home'), href: '/' },
    { name: t('nav.about'), href: '/a-propos' },
    { name: t('nav.rooms'), href: '/chambres' },
    { name: t('nav.services'), href: '/services' },
    { name: t('nav.restaurant'), href: '/restaurant' },
    { name: t('nav.gallery'), href: '/galerie' },
    { name: t('nav.reviews'), href: '/avis' },
    { name: t('nav.contact'), href: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Fixed container for both bars */}
      <div className="fixed top-0 left-0 right-0 z-50">
        {/* Top bar */}
        <div className="bg-primary text-primary-foreground py-2 text-sm">
          <div className="container mx-auto px-4 flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Phone className="w-4 h-4" />
                <span>+237 6 78 83 75 95</span>
              </div>
              <div className="hidden md:flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>78, rue LT0007DO3, PK8 - Douala</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
                className="text-primary-foreground hover:bg-primary-light"
              >
                <Globe className="w-4 h-4 mr-1" />
                {language === 'fr' ? 'EN' : 'FR'}
              </Button>
            </div>
          </div>
        </div>

        {/* Navigation bar */}
        <header
          className={`bg-background/95 backdrop-blur-md shadow-elegant transition-all duration-300 ${
            isScrolled ? 'bg-background/95 backdrop-blur-md shadow-elegant' : 'bg-background/95 backdrop-blur-md'
          }`}
        >
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <Link to="/" className="flex items-center space-x-2">
                <div className="bg-gradient-primary p-2 rounded-lg">
                  <span className="text-primary-foreground font-luxury font-bold text-xl">LF</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-luxury font-bold text-xl text-primary">Le Fiko</span>
                  <span className="text-xs text-muted-foreground">LUXURY HOTEL</span>
                </div>
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden lg:flex items-center space-x-8">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={`relative py-2 text-sm font-medium transition-colors hover:text-primary ${
                      isActive(item.href) ? 'text-primary' : 'text-foreground'
                    }`}
                  >
                    {item.name}
                    {isActive(item.href) && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary transform origin-left"></span>
                    )}
                  </Link>
                ))}
              </nav>

              {/* CTA Button */}
              <div className="hidden lg:flex items-center space-x-4">
                <Button asChild className="bg-gradient-primary hover:shadow-glow transition-all duration-300">
                  <Link to="/reservation">{t('nav.book')}</Link>
                </Button>
              </div>

              {/* Mobile menu button */}
              <Button
                variant="ghost"
                size="sm"
                className={`lg:hidden ${isScrolled ? 'text-foreground' : 'text-foreground'}`}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile menu */}
          {isMenuOpen && (
            <div className="lg:hidden bg-background/95 backdrop-blur-md border-t">
              <div className="container mx-auto px-4 py-4">
                <nav className="flex flex-col space-y-4">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      className={`py-2 text-sm font-medium transition-colors hover:text-primary ${
                        isActive(item.href) ? 'text-primary' : 'text-foreground'
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                  <Button asChild className="mt-4 bg-gradient-primary">
                    <Link to="/reservation" onClick={() => setIsMenuOpen(false)}>
                      {t('nav.book')}
                    </Link>
                  </Button>
                </nav>
              </div>
            </div>
          )}
        </header>
      </div>
    </>
  );
};

export default Header;
