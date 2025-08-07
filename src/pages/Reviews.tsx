import React from 'react';
import Layout from '@/components/layout/Layout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, User } from 'lucide-react';

const Reviews = () => {
  const reviews = [
    {
      id: 1,
      name: "Marie Dubois",
      rating: 5,
      comment: "Excellent séjour à l'Hôtel Le Fiko ! Service impeccable et chambres très confortables.",
      date: "2024-01-15"
    },
    {
      id: 2, 
      name: "John Smith",
      rating: 4,
      comment: "Great hotel in Douala. Clean rooms and friendly staff. Highly recommended!",
      date: "2024-01-10"
    }
  ];

  return (
    <Layout>
      <section className="relative py-24 bg-gradient-hero text-background">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-luxury font-bold mb-6">
              Avis Clients
            </h1>
            <p className="text-xl text-background/90">
              Découvrez les témoignages de nos clients satisfaits
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {reviews.map((review) => (
              <Card key={review.id} className="hover:shadow-luxury transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{review.name}</h3>
                      <div className="flex space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-4 h-4 ${i < review.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground">{review.comment}</p>
                  <p className="text-xs text-muted-foreground mt-4">{review.date}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button size="lg" className="bg-gradient-primary">
              Laisser un avis
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Reviews;