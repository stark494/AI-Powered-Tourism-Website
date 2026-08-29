import React from 'react';
import { Compass, Flame, Sparkles, Heart, MessageSquare } from 'lucide-react';

interface MobileNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAIChat: () => void;
  onOpenPlanner: () => void;
  savedTripsCount: number;
}

export const MobileNav: React.FC<MobileNavProps> = ({
  activeTab,
  setActiveTab,
  onOpenAIChat,
  onOpenPlanner,
  savedTripsCount
}) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 bg-[#FDFBF7]/95 backdrop-blur-md border-t border-[#E8E2D9] px-2 py-1.5 md:hidden shadow-lg">
      <div className="grid grid-cols-5 gap-1">
        
        {/* Explore */}
        <button
          id="mobile-nav-destinations"
          onClick={() => setActiveTab('destinations')}
          className={`flex flex-col items-center justify-center py-1.5 rounded-lg text-[10px] uppercase tracking-wider font-semibold transition-colors ${
            activeTab === 'destinations' ? 'text-[#7C2D12]' : 'text-[#5D544D]'
          }`}
        >
          <Compass className={`w-5 h-5 mb-0.5 ${activeTab === 'destinations' ? 'text-[#7C2D12]' : 'text-[#9A8F85]'}`} />
          <span>Explore</span>
        </button>

        {/* Temples */}
        <button
          id="mobile-nav-temples"
          onClick={() => setActiveTab('temples')}
          className={`flex flex-col items-center justify-center py-1.5 rounded-lg text-[10px] uppercase tracking-wider font-semibold transition-colors ${
            activeTab === 'temples' ? 'text-[#7C2D12]' : 'text-[#5D544D]'
          }`}
        >
          <Flame className={`w-5 h-5 mb-0.5 ${activeTab === 'temples' ? 'text-[#7C2D12]' : 'text-[#9A8F85]'}`} />
          <span>Temples</span>
        </button>

        {/* Center AI Plan button */}
        <button
          id="mobile-nav-plan"
          onClick={onOpenPlanner}
          className="flex flex-col items-center justify-center -mt-4 py-1"
        >
          <div className="w-12 h-12 rounded-full bg-[#7C2D12] text-white flex items-center justify-center shadow-lg border-2 border-white hover:bg-[#5A200D] transition-colors">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-[9px] font-bold text-[#7C2D12] uppercase tracking-wider mt-0.5">Plan</span>
        </button>

        {/* My Trips */}
        <button
          id="mobile-nav-trips"
          onClick={() => setActiveTab('trips')}
          className={`relative flex flex-col items-center justify-center py-1.5 rounded-lg text-[10px] uppercase tracking-wider font-semibold transition-colors ${
            activeTab === 'trips' ? 'text-[#7C2D12]' : 'text-[#5D544D]'
          }`}
        >
          <Heart className={`w-5 h-5 mb-0.5 ${activeTab === 'trips' ? 'text-[#7C2D12]' : 'text-[#9A8F85]'}`} />
          <span>Trips</span>
          {savedTripsCount > 0 && (
            <span className="absolute top-1 right-3 w-4 h-4 bg-[#7C2D12] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
              {savedTripsCount}
            </span>
          )}
        </button>

        {/* AI Guide Chat */}
        <button
          id="mobile-nav-chat"
          onClick={onOpenAIChat}
          className="flex flex-col items-center justify-center py-1.5 rounded-lg text-[10px] uppercase tracking-wider font-semibold text-[#5D544D] hover:text-[#7C2D12]"
        >
          <MessageSquare className="w-5 h-5 mb-0.5 text-[#D97706]" />
          <span>Guide</span>
        </button>

      </div>
    </div>
  );
};
