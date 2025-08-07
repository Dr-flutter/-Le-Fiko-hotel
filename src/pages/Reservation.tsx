import React from 'react';
import Layout from '@/components/layout/Layout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar, Users, CreditCard } from 'lucide-react';

const Reservation = () => {
  return (
    <Layout>
      <section className="py-24 bg-gradient-hero text-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-luxury font-bold mb-6">
              Réservation
            </h1>
            <p className="text-xl text-background/90">
              Réservez votre séjour à l'Hôtel Le Fiko
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <Card className="shadow-luxury">
            <CardContent className="p-8">
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="checkin">Date d'arrivée</Label>
                    <Input type="date" id="checkin" />
                  </div>
                  <div>
                    <Label htmlFor="checkout">Date de départ</Label>
                    <Input type="date" id="checkout" />
                  </div>
                </div>

                <div>
                  <Label htmlFor="guests">Nombre de personnes</Label>
                  <Input type="number" id="guests" min="1" max="4" defaultValue="2" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstname">Prénom</Label>
                    <Input type="text" id="firstname" placeholder="Votre prénom" />
                  </div>
                  <div>
                    <Label htmlFor="lastname">Nom</Label>
                    <Input type="text" id="lastname" placeholder="Votre nom" />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input type="email" id="email" placeholder="votre@email.com" />
                </div>

                <div>
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input type="tel" id="phone" placeholder="+237 6 XX XX XX XX" />
                </div>

                <Button type="submit" size="lg" className="w-full bg-gradient-primary hover:shadow-glow">
                  Confirmer la réservation
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default Reservation;