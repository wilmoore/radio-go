import { useState } from 'react';
import { Button } from './ui/button';
import { Dialog, DialogContent } from './ui/dialog';
import { Checkbox } from './ui/checkbox';
import { PictureInPicture } from 'lucide-react';

interface PipGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PipGuideModal({ isOpen, onClose }: PipGuideModalProps) {
  const [dontShowAgain, setDontShowAgain] = useState(false);

  const handleClose = () => {
    if (dontShowAgain) {
      localStorage.setItem('hidePipGuide', 'true');
    }
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-sm mx-auto">
        <div className="text-center space-y-6 p-6">
          {/* Illustration */}
          <div className="relative w-48 h-32 mx-auto bg-gray-100 rounded-lg flex items-center justify-center">
            <div className="w-32 h-20 bg-gray-300 rounded flex items-center justify-center">
              <span className="text-xs text-gray-600">Phone Screen</span>
            </div>
            <div className="absolute top-2 right-2 w-12 h-8 bg-[#FF0000] rounded flex items-center justify-center">
              <PictureInPicture className="w-3 h-3 text-white" />
            </div>
          </div>

          {/* Content */}
          <div>
            <h3 className="text-lg text-gray-900 mb-2">Picture-in-Picture Mode</h3>
            <p className="text-sm text-gray-600">
              Tap the PiP button to keep radio running while multitasking. Perfect for browsing other apps while your music continues.
            </p>
          </div>

          {/* Don't show again */}
          <div className="flex items-center space-x-2 justify-center">
            <Checkbox 
              id="dont-show"
              checked={dontShowAgain}
              onCheckedChange={setDontShowAgain}
            />
            <label htmlFor="dont-show" className="text-sm text-gray-600">
              Don't show again
            </label>
          </div>

          {/* Action */}
          <Button 
            onClick={handleClose}
            className="w-full bg-[#FF0000] hover:bg-[#E60000] text-white"
          >
            Got it!
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}