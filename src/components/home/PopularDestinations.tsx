import React, { useState } from 'react';
import { Destination, ReligionTradition } from '../../types';
import { DESTINATIONS } from '../../data/destinationsData';
import { MapPin, Calendar, Heart, ArrowRight, Sparkles, Star, Users } from 'lucide-react';

interface PopularDestinationsProps {
  onSelectDestination: (slug: string) => void;
  onPlanTripForDestination: (destName: string) => void;
  favoriteSlugs: string[];
  onToggleFavorite: (slug: string) => void;
}

export const PopularDestinations: React.FC<PopularDestinationsProps> = ({
  onSelectDestination,
  onPlanTripForDestination,
  favoriteSlugs,
  onToggleFavorite
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');

  const filterTabs = [
    { id: 'All', label: 'All Sacred Circuits' },
    { id: 'Jyotirlingas', label: '🔱 Jyotirlingas' },
    { id: 'Char Dham', label: '☸️ Char Dham' },
    { id: 'Sacred Rivers & Ghats', label: '🌊 Sacred Ghats' },
    { id: 'Sikhism', label: '☬ Sikh Pilgrimages' },
    { id: 'Buddhism', label: '🌸 Buddhist Circuit' }
  ];

  const filteredDestinations = DESTINATIONS.filter((dest) => {
    if (selectedFilter === 'All') return true;
    if (selectedFilter === 'Sikhism' || selectedFilter === 'Buddhism' || selectedFilter === 'Hinduism') {
      return dest.traditions.includes(selectedFilter as ReligionTradition);
    }
    return dest.categories.includes(selectedFilter as any);
  });

  return (
    <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#B45309] uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Discover Holy Shrines</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#7C2D12] tracking-tight">
            Sacred Destinations of India
          </h2>
          <p className="text-sm text-[#5D544D] mt-1">
            Explore centuries of living devotion, ancient architecture, and divine atmosphere.
          </p>
        </div>

        {/* Filter Badges */}
        <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 max-w-full">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedFilter === tab.id
                  ? 'bg-[#7C2D12] text-white shadow-xs'
                  : 'bg-white text-[#5D544D] border border-[#E8E2D9] hover:bg-[#FDFBF7]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Destinations */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {filteredDestinations.map((dest) => {
          const isFav = favoriteSlugs.includes(dest.slug) || favoriteSlugs.includes(dest.id);
          return (
            <div
              key={dest.id}
              id={`destination-card-${dest.slug}`}
              className="group bg-white rounded-2xl overflow-hidden border border-[#E8E2D9] shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Card Photo Container */}
              <div className="relative aspect-16/10 overflow-hidden bg-[#F5EFE6]">
                <img
                  src={dest.heroImage}
                  alt={dest.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 card-gradient-overlay" />

                {/* State Tag & Favorite Button */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded bg-white/95 backdrop-blur-md text-[10px] font-bold text-[#7C2D12] uppercase tracking-wider border border-[#E8E2D9] flex items-center gap-1 shadow-xs">
                    <MapPin className="w-3 h-3 text-[#D97706]" />
                    {dest.state}
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(dest.slug);
                    }}
                    className={`p-2 rounded-full backdrop-blur-md transition-colors ${
                      isFav 
                        ? 'bg-rose-500 text-white shadow-sm' 
                        : 'bg-black/40 text-white/80 hover:text-white hover:bg-black/60'
                    }`}
                    title={isFav ? 'Remove from favorites' : 'Save to favorites'}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-white' : ''}`} />
                  </button>
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <p className="text-[10px] font-bold text-[#FFD6AD] uppercase tracking-widest flex items-center gap-1 mb-0.5">
                    {dest.traditions.join(' • ')}
                  </p>
                  <h3 className="font-serif text-2xl font-bold leading-tight text-white group-hover:text-[#FFC266] transition-colors">
                    {dest.name}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-xs text-[#5D544D] line-clamp-2 leading-relaxed">
                    {dest.tagline}
                  </p>

                  {/* Highlights and Best Time */}
                  <div className="mt-3.5 pt-3 border-t border-[#E8E2D9] space-y-2">
                    <div className="flex items-center justify-between text-xs text-[#5D544D]">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#D97706]" />
                        <span>Best: {dest.bestTimeToVisit.split('(')[0]}</span>
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#D97706]/15 text-[#B45309] font-bold text-[10px] uppercase tracking-wider">
                        {dest.idealDurationDays} Days Ideal
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs text-[#5D544D]">
                      <span className="flex items-center gap-1">
                        <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500/20" />
                        <span>Senior Rating: <strong className="text-[#2D241E]">{dest.seniorFriendlyScore}/5</strong></span>
                      </span>
                      <span className="text-[11px] text-emerald-700 font-semibold">
                        ✓ Ramps & Sugam Darshan
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-2 flex items-center gap-2">
                  <button
                    onClick={() => onSelectDestination(dest.slug)}
                    className="flex-1 py-2.5 px-3 rounded-lg border border-[#E8E2D9] bg-[#FDFBF7] hover:bg-[#F5EFE6] text-xs font-bold text-[#7C2D12] text-center transition-colors uppercase tracking-wider"
                  >
                    View Shrines
                  </button>

                  <button
                    onClick={() => onPlanTripForDestination(dest.name)}
                    className="py-2.5 px-3.5 rounded-lg btn-saffron-primary text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs uppercase tracking-wider"
                    title="Plan with AI"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Plan</span>
                  </button>
                </div>

              </div>

            </div>
          );
        })}
      </div>

    </section>
  );
};
