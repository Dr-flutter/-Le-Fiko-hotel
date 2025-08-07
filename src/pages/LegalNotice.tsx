import React from 'react';
import Layout from '@/components/layout/Layout';

const LegalNotice = () => {
  return (
    <Layout>
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl font-luxury font-bold mb-8">Mentions Légales</h1>
          
          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-semibold mb-4">Informations Légales</h2>
              <p>
                <strong>Dénomination sociale :</strong> Hôtel Le Fiko<br />
                <strong>Adresse :</strong> 78, rue LT0007DO3, Quartier PK8, Bassa, Douala, Cameroun<br />
                <strong>Téléphone :</strong> +237 6 78 83 75 95<br />
                <strong>Email :</strong> ibrahim@gmail.com
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Conditions d'Annulation</h2>
              <p>
                Les réservations peuvent être annulées gratuitement jusqu'à 24h avant la date d'arrivée prévue. 
                Toute annulation tardive ou non-présentation entraînera la facturation de la première nuit.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Protection des Données</h2>
              <p>
                Conformément à la réglementation en vigueur, vous disposez d'un droit d'accès, de rectification 
                et de suppression des données vous concernant. Pour exercer ce droit, contactez-nous à l'adresse 
                email mentionnée ci-dessus.
              </p>
            </section>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default LegalNotice;