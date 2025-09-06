import { useState } from 'react';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface OnboardingCarouselProps {
  onComplete: () => void;
}

const slides = [
  {
    title: "Pick a Song",
    description: "Paste any YouTube Music link to get started",
    icon: "🎵"
  },
  {
    title: "We'll Start Its Radio",
    description: "Automatically launch the radio station for endless music",
    icon: "📻"
  },
  {
    title: "Stay In-App with PiP",
    description: "Use Picture-in-Picture to multitask while music plays",
    icon: "📱"
  }
];

export function OnboardingCarousel({ onComplete }: OnboardingCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center p-6">
        <Button 
          variant="ghost" 
          onClick={onComplete}
          className="text-gray-600"
        >
          Skip
        </Button>
        <div className="flex space-x-2">
          {slides.map((_, index) => (
            <div 
              key={index}
              className={`w-2 h-2 rounded-full ${
                index === currentSlide ? 'bg-[#FF0000]' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        <div className="text-8xl mb-8">
          {slides[currentSlide].icon}
        </div>
        <h2 className="text-2xl mb-4 text-gray-900">
          {slides[currentSlide].title}
        </h2>
        <p className="text-lg text-gray-600 mb-12 max-w-sm">
          {slides[currentSlide].description}
        </p>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center p-6">
        <Button 
          variant="ghost" 
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="flex items-center"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back
        </Button>
        
        <Button 
          onClick={nextSlide}
          className="bg-[#FF0000] hover:bg-[#E60000] text-white flex items-center"
        >
          {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
          {currentSlide < slides.length - 1 && <ChevronRight className="w-4 h-4 ml-1" />}
        </Button>
      </div>
    </div>
  );
}