import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, Volume2, VolumeX, Maximize2 } from 'lucide-react';

interface VirtualTourProps {
  roomId: string;
  roomName: string;
  tourUrl: string;
}

const VirtualTour: React.FC<VirtualTourProps> = ({ roomId, roomName, tourUrl }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const hotspots = [
    { id: 1, x: 30, y: 40, title: "Lit King Size", description: "Literie de luxe 180x200cm" },
    { id: 2, x: 70, y: 50, title: "Salle de bain", description: "Douche italienne & baignoire" },
    { id: 3, x: 50, y: 30, title: "Balcon privé", description: "Vue panoramique sur Douala" },
  ];

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardContent className="p-0">
        <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            src={tourUrl}
            muted={isMuted}
            loop
            playsInline
          />
          
          {/* Hotspots */}
          {hotspots.map((hotspot) => (
            <button
              key={hotspot.id}
              className="absolute w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full border-2 border-white animate-pulse hover:scale-110 transition-transform"
              style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
              onClick={() => alert(`${hotspot.title}: ${hotspot.description}`)}
            >
              <span className="sr-only">{hotspot.title}</span>
            </button>
          ))}

          {/* Controls */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="text-white hover:text-white hover:bg-white/20"
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                </Button>
                
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsMuted(!isMuted)}
                  className="text-white hover:text-white hover:bg-white/20"
                >
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </Button>
                
                <span className="text-sm">{roomName} - Tour Virtuel 360°</span>
              </div>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="text-white hover:text-white hover:bg-white/20"
              >
                <Maximize2 className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
        
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-2">Explorez la {roomName}</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Naviguez dans la chambre en 360° et découvrez chaque détail de luxe
          </p>
          
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">Vue Jour</Button>
            <Button variant="outline" size="sm">Vue Nuit</Button>
            <Button variant="outline" size="sm">Détails</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default VirtualTour;
