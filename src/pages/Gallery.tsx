import React, { useState } from 'react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import hotelExterior from '@/assets/hotel-exterior.jpg';
import hotelLobby from '@/assets/hotel-lobby.jpg';
import hotelRoom from '@/assets/hotel-room.jpg';
import restaurantInterior from '@/assets/restaurant-interior.jpg';

const Gallery = () => {
  const [filter, setFilter] = useState('all');

  const images = [
    { src: hotelExterior, category: 'exterior', title: 'Façade de l\'hôtel' },
    { src: hotelLobby, category: 'lobby', title: 'Hall d\'accueil' },
    { src: hotelRoom, category: 'rooms', title: 'Chambre double' },
    { src: restaurantInterior, category: 'restaurant', title: 'Restaurant Le Lidjel' },
  ];

  const filteredImages = filter === 'all' ? images : images.filter(img => img.category === filter);

  return (
    <Layout>
      <section className="relative py-24 bg-gradient-hero text-background">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-luxury font-bold mb-6">
              Galerie Photo
            </h1>
            <p className="text-xl text-background/90">
              Découvrez l'élégance de l'Hôtel Le Fiko en images
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-center mb-8 space-x-4">
            {['all', 'exterior', 'lobby', 'rooms', 'restaurant'].map(category => (
              <Button
                key={category}
                variant={filter === category ? 'default' : 'outline'}
                onClick={() => setFilter(category)}
              >
                {category === 'all' ? 'Tout' : category}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image, index) => (
              <div key={index} className="group cursor-pointer">
                <img 
                  src={image.src} 
                  alt={image.title}
                  className="w-full h-64 object-cover rounded-lg shadow-card group-hover:shadow-luxury transition-all duration-300 transform group-hover:scale-105"
                />
                <h3 className="mt-4 text-center font-medium">{image.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Gallery;