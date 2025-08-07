import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Eye, Play, Maximize2, Volume2, VolumeX } from 'lucide-react';

const VirtualTourDemo: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [showTour, setShowTour] = useState(false);

  // Simulated 360° tour data
  const tourData = {
    roomName: "Suite Présidentielle",
    hotspots: [
      { id: 1, x: 30, y: 40, title: "Lit King Size", description: "Literie de luxe avec vue sur la baie" },
      { id: 2, x: 70, y: 50, title: "Salle de bain", description: "Douche italienne et baignoire spa" },
      { id: 3, x: 50, y: 30, title: "Balcon privé", description: "Vue panoramique sur Douala" },
      { id: 4, x: 20, y: 60, title: "Coin salon", description: "Espace détente avec canapé en cuir" },
    ]
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4">
      <Card className="border-2 border-purple-200">
        <CardContent className="p-6">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold mb-2">Tour Virtuel 360°</h3>
            <p className="text-muted-foreground">
              Explorez notre Suite Présidentielle en réalité virtuelle
            </p>
          </div>

          {/* Tour Preview */}
          <div className="relative aspect-video bg-gradient-to-br from-purple-900 to-pink-900 rounded-lg overflow-hidden mb-6">
            {/* Simulated 360° View */}
            <div className="absolute inset-0">
              {/* Panoramic Room Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-amber-100 via-amber-50 to-amber-100">
                {/* Room Elements */}
                <div className="absolute top-1/4 left-1/4 w-32 h-24 bg-amber-200 rounded-lg shadow-lg">
                  <div className="text-xs text-center p-2">Lit King Size</div>
                </div>
                
                <div className="absolute top-1/3 right-1/4 w-20 h-16 bg-blue-200 rounded-lg shadow-lg">
                  <div className="text-xs text-center p-2">Fenêtre</div>
                </div>
                
                <div className="absolute bottom-1/4 left-1/3 w-28 h-20 bg-green-200 rounded-lg shadow-lg">
                  <div className="text-xs text-center p-2">Coin Salon</div>
                </div>
                
                <div className="absolute bottom-1/3 right-1/3 w-24 h-20 bg-purple-200 rounded-lg shadow-lg">
                  <div className="text-xs text-center p-2">Salle de bain</div>
                </div>
              </div>

              {/* Interactive Hotspots */}
              {tourData.hotspots.map((hotspot) => (
                <button
                  key={hotspot.id}
                  className="absolute w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full border-2 border-white animate-pulse hover:scale-110 transition-transform"
                  style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                  onClick={() => alert(`${hotspot.title}: ${hotspot.description}`)}
                >
                  <Eye className="w-4 h-4 text-white" />
                </button>
              ))}

              {/* Controls Overlay */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="bg-white/20 backdrop-blur-sm"
                    aria-label={isPlaying ? "Pause audio" : "Play audio"}
                  >
                    {isPlaying ? <VolumeX className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => setIsMuted(!isMuted)}
                    className="bg-white/20 backdrop-blur-sm"
                    aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </Button>
                </div>
                <Button
                  size="sm"
                  variant="secondary"
                  className="bg-white/20 backdrop-blur-sm"
                >
                  <Maximize2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4">
            <Button 
              onClick={() => setShowTour(true)}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              <Eye className="w-4 h-4 mr-2" />
              Démarrer le Tour 360°
            </Button>
            <Button variant="outline">
              Vue Jour
            </Button>
            <Button variant="outline">
              Vue Nuit
            </Button>
          </div>

          {/* Tour Modal */}
          {showTour && (
            <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
                <div className="flex items-center justify-between p-4 border-b">
                  <h3 className="text-lg font-semibold">Tour Virtuel - {tourData.roomName}</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowTour(false)}
                  >
                    Fermer
                  </Button>
                </div>
                <div className="p-4">
                  <div className="aspect-video bg-gradient-to-br from-purple-900 to-pink-900 rounded-lg flex items-center justify-center">
                    <div className="text-center text-white">
                      <Eye className="w-16 h-16 mx-auto mb-4" />
                      <p className="text-lg">360° Tour Virtuel en cours...</p>
                      <p className="text-sm opacity-75">Utilisez votre souris pour naviguer</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default VirtualTourDemo;
