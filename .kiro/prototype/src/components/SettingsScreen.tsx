import { useState } from 'react';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { ArrowLeft, Trash2, Info } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';

interface SettingsScreenProps {
  onBack: () => void;
}

export function SettingsScreen({ onBack }: SettingsScreenProps) {
  const [autoStartRadio, setAutoStartRadio] = useState(true);
  const [showClearAlert, setShowClearAlert] = useState(false);

  const handleClearRecents = () => {
    setShowClearAlert(true);
    setTimeout(() => setShowClearAlert(false), 3000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="flex items-center p-6 bg-white border-b border-gray-100">
        <Button 
          variant="ghost" 
          size="sm"
          onClick={onBack}
          className="text-gray-600 mr-3"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-xl text-gray-900">Settings</h1>
      </div>

      {/* Content */}
      <div className="p-6 space-y-8">
        {/* Playback Settings */}
        <div className="space-y-6">
          <h2 className="text-lg text-gray-900">Playback</h2>
          
          <div className="flex items-center justify-between py-3">
            <div>
              <h3 className="text-base text-gray-900">Auto-start Radio</h3>
              <p className="text-sm text-gray-600">
                Automatically start radio mode instead of playing single tracks
              </p>
            </div>
            <Switch 
              checked={autoStartRadio}
              onCheckedChange={setAutoStartRadio}
            />
          </div>
        </div>

        {/* Data Management */}
        <div className="space-y-6">
          <h2 className="text-lg text-gray-900">Data</h2>
          
          <div className="space-y-3">
            <Button 
              variant="outline"
              onClick={handleClearRecents}
              className="w-full justify-start text-gray-700 border-gray-200"
            >
              <Trash2 className="w-4 h-4 mr-3" />
              Clear Recent Seeds
            </Button>
            
            {showClearAlert && (
              <Alert className="border-green-200 bg-green-50">
                <AlertDescription className="text-green-800">
                  Recent seeds cleared successfully
                </AlertDescription>
              </Alert>
            )}
          </div>
        </div>

        {/* About */}
        <div className="space-y-6">
          <h2 className="text-lg text-gray-900">About</h2>
          
          <div className="space-y-4 text-sm text-gray-600">
            <div className="flex items-center space-x-3">
              <Info className="w-4 h-4" />
              <span>Version 1.0.0</span>
            </div>
            
            <p className="leading-relaxed">
              YouTube Radio Helper provides a streamlined interface for launching YouTube Music radio stations. 
              All playback is handled by YouTube Music's official player embedded in a WebView.
            </p>
            
            <div className="pt-4 border-t border-gray-100">
              <h4 className="mb-2 text-gray-900">Features:</h4>
              <ul className="space-y-1 text-sm">
                <li>• In-app YouTube Music player</li>
                <li>• Picture-in-Picture support</li>
                <li>• Recent seeds tracking</li>
                <li>• No ads removed (respects YouTube Premium)</li>
              </ul>
            </div>
            
            <div className="pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-500">
                This app respects YouTube's terms of service and does not modify or circumvent any YouTube features.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}