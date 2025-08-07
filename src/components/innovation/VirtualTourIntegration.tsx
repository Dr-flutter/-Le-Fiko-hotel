import React from 'react';
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Eye } from 'lucide-react';
import VirtualTour from './VirtualTour';

interface VirtualTourIntegrationProps {
  roomId: string;
  roomName: string;
}

const VirtualTourIntegration: React.FC<VirtualTourIntegrationProps> = ({ roomId, roomName }) => {
  const [showTour, setShowTour] = useState(false);

  return (
    <div className="w-full">
      {/* Tour Preview Card */}
      <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-lg font-semibold mb-2">Tour Virtuel 360°</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Explorez la {roomName} en réalité virtuelle
              </p>
            </div>
            
            <Button 
              onClick={() => setShowTour(true)}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              <Eye className="w-4 h-4 mr-2" />
              Démarrer le Tour
            </Button>
          </div>
          
          {/* Tour Preview Image */}
          <div className="mt-4 relative aspect-video bg-gradient-to-br from-purple-900/20 to-pink-900/20 rounded-lg overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Play className="w-12 h-12 text-white mb-2 mx-auto" />
                <p className="text-white text-sm">Cliquez pour commencer</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tour Modal */}
      {showTour && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-lg font-semibold">Tour Virtuel - {roomName}</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowTour(false)}
              >
                Fermer
              </Button>
            </div>
            <div className="p-4">
              <VirtualTour 
                roomId={roomId} 
                roomName={roomName} 
                tourUrl={`/tours/${roomId}-360.mp4`}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VirtualTourIntegration;
