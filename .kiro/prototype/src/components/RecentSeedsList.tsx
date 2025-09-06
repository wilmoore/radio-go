import { Play } from 'lucide-react';

interface RecentSeed {
  id: string;
  title: string;
  artist: string;
  thumbnail: string;
}

const recentSeeds: RecentSeed[] = [
  {
    id: '1',
    title: 'Shape of You',
    artist: 'Ed Sheeran',
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop'
  },
  {
    id: '2', 
    title: 'No Role Modelz',
    artist: 'J. Cole',
    thumbnail: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=100&h=100&fit=crop'
  },
  {
    id: '3',
    title: 'Levitating',
    artist: 'Dua Lipa', 
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop'
  },
  {
    id: '4',
    title: 'Radioactive',
    artist: 'Imagine Dragons',
    thumbnail: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=100&h=100&fit=crop'
  },
  {
    id: '5',
    title: 'Bad Guy',
    artist: 'Billie Eilish',
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop'
  }
];

interface RecentSeedsListProps {
  onSeedSelect: (seed: RecentSeed) => void;
}

export function RecentSeedsList({ onSeedSelect }: RecentSeedsListProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-lg text-gray-900 mb-4">Recent Seeds</h3>
      {recentSeeds.map((seed, index) => (
        <div 
          key={seed.id}
          className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
          onClick={() => onSeedSelect(seed)}
          style={{
            animationDelay: `${index * 100}ms`
          }}
        >
          <div className="relative">
            <img 
              src={seed.thumbnail}
              alt={seed.title}
              className="w-12 h-12 rounded-lg object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all rounded-lg flex items-center justify-center">
              <Play className="w-4 h-4 text-white opacity-0 hover:opacity-100 transition-opacity" />
            </div>
          </div>
          
          <div className="flex-1">
            <p className="text-sm text-gray-900">{seed.title}</p>
            <p className="text-xs text-gray-600">{seed.artist}</p>
          </div>
          
          <div className="w-8 h-8 bg-[#FF0000] rounded-full flex items-center justify-center">
            <Play className="w-4 h-4 text-white" />
          </div>
        </div>
      ))}
    </div>
  );
}