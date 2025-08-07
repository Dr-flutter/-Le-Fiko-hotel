import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'fr' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'nav.rooms': 'Chambres',
    'nav.services': 'Services',
    'nav.restaurant': 'Restaurant',
    'nav.gallery': 'Galerie',
    'nav.reviews': 'Avis',
    'nav.contact': 'Contact',
    'nav.book': 'Réserver',

    // Hero section
    'hero.title': 'Bienvenue à l\'Hôtel Le Fiko',
    'hero.subtitle': 'Votre refuge de luxe au cœur de Douala',
    'hero.description': 'Découvrez l\'élégance et le confort dans notre établissement 4 étoiles situé dans le quartier prestigieux de Bassa.',
    'hero.cta': 'Réserver maintenant',
    'hero.discover': 'Découvrir nos services',

    // Common
    'common.book_now': 'Réserver maintenant',
    'common.learn_more': 'En savoir plus',
    'common.view_all': 'Voir tout',
    'common.back': 'Retour',
    'common.next': 'Suivant',
    'common.previous': 'Précédent',
    'common.close': 'Fermer',
    'common.submit': 'Envoyer',
    'common.loading': 'Chargement...',

    // About
    'about.title': 'À propos de l\'Hôtel Le Fiko',
    'about.description': 'Situé au cœur de Douala, l\'Hôtel Le Fiko vous offre une expérience d\'hospitalité exceptionnelle alliant confort moderne et charme africain authentique.',

    // Rooms
    'rooms.title': 'Nos Chambres',
    'rooms.subtitle': 'Confort et élégance à votre service',
    'rooms.double': 'Chambre Double',
    'rooms.amenities': 'Équipements',

    // Footer
    'footer.address': 'Adresse',
    'footer.contact': 'Contact',
    'footer.follow': 'Suivez-nous',
    'footer.rights': 'Tous droits réservés',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.rooms': 'Rooms',
    'nav.services': 'Services',
    'nav.restaurant': 'Restaurant',
    'nav.gallery': 'Gallery',
    'nav.reviews': 'Reviews',
    'nav.contact': 'Contact',
    'nav.book': 'Book Now',

    // Hero section
    'hero.title': 'Welcome to Hotel Le Fiko',
    'hero.subtitle': 'Your luxury retreat in the heart of Douala',
    'hero.description': 'Discover elegance and comfort in our 4-star establishment located in the prestigious Bassa district.',
    'hero.cta': 'Book Now',
    'hero.discover': 'Discover our services',

    // Common
    'common.book_now': 'Book Now',
    'common.learn_more': 'Learn More',
    'common.view_all': 'View All',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.previous': 'Previous',
    'common.close': 'Close',
    'common.submit': 'Submit',
    'common.loading': 'Loading...',

    // About
    'about.title': 'About Hotel Le Fiko',
    'about.description': 'Located in the heart of Douala, Hotel Le Fiko offers you an exceptional hospitality experience combining modern comfort and authentic African charm.',

    // Rooms
    'rooms.title': 'Our Rooms',
    'rooms.subtitle': 'Comfort and elegance at your service',
    'rooms.double': 'Double Room',
    'rooms.amenities': 'Amenities',

    // Footer
    'footer.address': 'Address',
    'footer.contact': 'Contact',
    'footer.follow': 'Follow us',
    'footer.rights': 'All rights reserved',
  }
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('fr');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};