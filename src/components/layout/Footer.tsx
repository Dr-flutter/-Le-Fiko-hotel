import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Hotel Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-secondary p-2 rounded-lg">
                <span className="text-primary font-luxury font-bold text-xl">LF</span>
              </div>
              <div className="flex flex-col">
                <span className="font-luxury font-bold text-xl">Le Fiko</span>
                <span className="text-xs text-primary-glow">LUXURY HOTEL</span>
              </div>
            </div>
            <p className="text-sm text-primary-glow leading-relaxed">
              Votre refuge de luxe au cœur de Douala, alliant confort moderne et charme africain authentique.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">{t('footer.contact')}</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                <div className="text-sm text-primary-glow">
                  <p>78, rue LT0007DO3</p>
                  <p>Quartier PK8, Bassa</p>
                  <p>Douala, Cameroun</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-secondary" />
                <span className="text-sm text-primary-glow">+237 6 78 83 75 95</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-secondary" />
                <span className="text-sm text-primary-glow">ibrahim@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Liens rapides</h3>
            <nav className="flex flex-col space-y-2">
              <Link to="/chambres" className="text-sm text-primary-glow hover:text-secondary transition-colors">
                Nos chambres
              </Link>
              <Link to="/services" className="text-sm text-primary-glow hover:text-secondary transition-colors">
                Services
              </Link>
              <Link to="/restaurant" className="text-sm text-primary-glow hover:text-secondary transition-colors">
                Restaurant
              </Link>
              <Link to="/reservation" className="text-sm text-primary-glow hover:text-secondary transition-colors">
                Réservation
              </Link>
              <Link to="/contact" className="text-sm text-primary-glow hover:text-secondary transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">{t('footer.follow')}</h3>
            <div className="flex space-x-4">
              <a href="#" className="bg-primary-light p-3 rounded-full hover:bg-secondary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-primary-light p-3 rounded-full hover:bg-secondary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-primary-light p-3 rounded-full hover:bg-secondary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
            <div className="text-sm text-primary-glow">
              <p>Ouvert 24h/24</p>
              <p>Réception disponible</p>
              <p>Service client dédié</p>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-primary-light mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-primary-glow">
            © 2024 Hôtel Le Fiko. {t('footer.rights')}.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link to="/mentions-legales" className="text-sm text-primary-glow hover:text-secondary transition-colors">
              Mentions légales
            </Link>
            <span className="text-primary-glow">•</span>
            <a href="#" className="text-sm text-primary-glow hover:text-secondary transition-colors">
              Politique de confidentialité
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;