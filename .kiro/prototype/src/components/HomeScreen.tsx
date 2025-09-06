import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { RecentSeedsList } from './RecentSeedsList';
import { Settings, Radio } from 'lucide-react';

interface HomeScreenProps {
  onPlayerOpen: (url?: string, seed?: any) => void;
  onSettingsOpen: () => void;
}

export function HomeScreen({ onPlayerOpen, onSettingsOpen }: HomeScreenProps) {
  const [urlInput, setUrlInput] = useState('');

  const handleLaunchRadio = () => {
    if (urlInput.trim()) {
      onPlayerOpen(urlInput);
      setUrlInput('');
    }
  };

  const handleSeedSelect = (seed: any) => {
    onPlayerOpen(undefined, seed);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="flex justify-between items-center p-6 bg-white border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-[#FF0000] rounded-full flex items-center justify-center">
            <Radio className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl text-gray-900">YouTube Radio</h1>
        </div>
        <Button 
          variant="ghost" 
          size="sm"
          onClick={onSettingsOpen}
          className="text-gray-600"
        >
          <Settings className="w-5 h-5" />
        </Button>
      </div>

      {/* Content */}
      <div className="p-6 space-y-8">
        {/* URL Input Section */}
        <div className="space-y-4">
          <h2 className="text-lg text-gray-900">Start Radio from Any Song</h2>
          <div className="flex space-x-3">
            <Input
              type="text"
              placeholder="Paste YouTube URL..."
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              className="flex-1 bg-gray-50 border-gray-200 rounded-lg"
            />
            <Button 
              onClick={handleLaunchRadio}
              disabled={!urlInput.trim()}
              className="bg-[#FF0000] hover:bg-[#E60000] text-white px-6"
            >
              Launch Radio
            </Button>
          </div>
          <p className="text-sm text-gray-500">
            Works with YouTube Music, YouTube, and Spotify links
          </p>
        </div>

        {/* Recent Seeds */}
        <RecentSeedsList onSeedSelect={handleSeedSelect} />
      </div>
    </div>
  );
}