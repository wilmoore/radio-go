import { useState } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { OnboardingCarousel } from './components/OnboardingCarousel';
import { HomeScreen } from './components/HomeScreen';
import { PlayerScreen } from './components/PlayerScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { Home, Clock, Settings } from 'lucide-react';

type Screen = 'splash' | 'onboarding' | 'home' | 'player' | 'settings';
type Tab = 'home' | 'recents' | 'settings';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [playerData, setPlayerData] = useState<{ url?: string; seed?: any }>({});

  const handleSplashComplete = () => {
    setCurrentScreen('onboarding');
  };

  const handleOnboardingComplete = () => {
    setCurrentScreen('home');
  };

  const handlePlayerOpen = (url?: string, seed?: any) => {
    setPlayerData({ url, seed });
    setCurrentScreen('player');
  };

  const handlePlayerBack = () => {
    setCurrentScreen('home');
    setPlayerData({});
  };

  const handleSettingsOpen = () => {
    setCurrentScreen('settings');
  };

  const handleSettingsBack = () => {
    setCurrentScreen('home');
  };

  const renderTabBar = () => {
    if (currentScreen !== 'home' && currentScreen !== 'settings') return null;

    return (
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4">
        <div className="flex justify-around">
          <button
            onClick={() => {
              setActiveTab('home');
              setCurrentScreen('home');
            }}
            className={`flex flex-col items-center space-y-1 ${
              activeTab === 'home' ? 'text-[#FF0000]' : 'text-gray-500'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-xs">Home</span>
          </button>
          
          <button
            onClick={() => setActiveTab('recents')}
            className={`flex flex-col items-center space-y-1 ${
              activeTab === 'recents' ? 'text-[#FF0000]' : 'text-gray-500'
            }`}
          >
            <Clock className="w-5 h-5" />
            <span className="text-xs">Recents</span>
          </button>
          
          <button
            onClick={() => {
              setActiveTab('settings');
              setCurrentScreen('settings');
            }}
            className={`flex flex-col items-center space-y-1 ${
              activeTab === 'settings' ? 'text-[#FF0000]' : 'text-gray-500'
            }`}
          >
            <Settings className="w-5 h-5" />
            <span className="text-xs">Settings</span>
          </button>
        </div>
      </div>
    );
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onComplete={handleSplashComplete} />;
      
      case 'onboarding':
        return <OnboardingCarousel onComplete={handleOnboardingComplete} />;
      
      case 'home':
        return (
          <div className="pb-20">
            <HomeScreen 
              onPlayerOpen={handlePlayerOpen}
              onSettingsOpen={handleSettingsOpen}
            />
          </div>
        );
      
      case 'player':
        return (
          <PlayerScreen 
            url={playerData.url}
            seed={playerData.seed}
            onBack={handlePlayerBack}
          />
        );
      
      case 'settings':
        return (
          <div className="pb-20">
            <SettingsScreen onBack={handleSettingsBack} />
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="size-full bg-white">
      {renderScreen()}
      {renderTabBar()}
    </div>
  );
}