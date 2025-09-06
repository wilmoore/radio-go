import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { PipGuideModal } from './PipGuideModal';
import { ArrowLeft, PictureInPicture, Info } from 'lucide-react';

interface PlayerScreenProps {
  url?: string;
  seed?: any;
  onBack: () => void;
}

export function PlayerScreen({ url, seed, onBack }: PlayerScreenProps) {
  const [showPipGuide, setShowPipGuide] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    // Check if PiP guide should be shown (first time)
    const hidePipGuide = localStorage.getItem('hidePipGuide');
    if (!hidePipGuide) {
      const timer = setTimeout(() => {
        setShowPipGuide(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    // Simulate starting playback
    const timer = setTimeout(() => {
      setIsPlaying(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handlePipActivate = () => {
    // In a real app, this would activate PiP mode
    alert('PiP mode activated! (This is a demo)');
  };

  const currentTrack = seed || {
    title: 'Loading...',
    artist: 'YouTube Music',
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop'
  };

  return (
    <div className="min-h-screen bg-black text-white relative">
      {/* Native Overlay Controls */}
      <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-b from-black/80 to-transparent p-6">
        <div className="flex justify-between items-center">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={onBack}
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </Button>
          
          <Button 
            variant="ghost" 
            size="sm"
            onClick={handlePipActivate}
            className="text-white hover:bg-white/20"
          >
            <PictureInPicture className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Station Info Overlay */}
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black/90 to-transparent p-6">
        <div className="flex items-center space-x-4">
          <img 
            src={currentTrack.thumbnail}
            alt={currentTrack.title}
            className="w-16 h-16 rounded-lg object-cover"
          />
          <div className="flex-1">
            <h3 className="text-lg">{currentTrack.title}</h3>
            <p className="text-sm text-gray-300">{currentTrack.artist}</p>
            <div className="flex items-center mt-2 text-xs text-gray-400">
              <div className="w-2 h-2 bg-[#FF0000] rounded-full mr-2 animate-pulse"></div>
              {isPlaying ? 'Radio Station Playing' : 'Loading...'}
            </div>
          </div>
          <Button 
            variant="ghost" 
            size="sm"
            className="text-white hover:bg-white/20"
          >
            <Info className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Simulated WebView Content */}
      <div className="w-full h-full bg-black flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-32 h-32 bg-[#FF0000] rounded-full flex items-center justify-center mx-auto mb-6">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="white">
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
            </svg>
          </div>
          <h2 className="text-xl">YouTube Music Radio</h2>
          <p className="text-gray-400">
            {isPlaying ? 'Now playing radio station...' : 'Connecting to YouTube Music...'}
          </p>
          {!isPlaying && (
            <div className="w-8 h-8 border-2 border-[#FF0000] border-t-transparent rounded-full animate-spin mx-auto mt-4"></div>
          )}
        </div>
      </div>

      {/* PiP Guide Modal */}
      <PipGuideModal 
        isOpen={showPipGuide}
        onClose={() => setShowPipGuide(false)}
      />
    </div>
  );
}