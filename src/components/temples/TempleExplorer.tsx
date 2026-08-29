import React, { useState, useMemo } from 'react';
import { TEMPLES } from '../../data/templesData';
import { Temple, ReligionTradition } from '../../types';
import { 
  Search, 
  MapPin, 
  Clock, 
  Flame, 
  Sparkles, 
  ShieldCheck, 
  Heart, 
  CheckCircle2, 
  X,
  Calendar
} from 'lucide-react';

interface TempleExplorerProps {
  onSelectTemple: (templeSlug: string) => void;
  onPlanTripForTemple: (destName: string) => void;
}

export const TempleExplorer: React.FC<TempleExplorerProps> = ({
  onSelectTemple,
  onPlanTripForTemple
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTradition, setSelectedTradition] = useState<string>('All');
  const [seniorOnly, setSeniorOnly] = useState(false);

  const traditions = ['All', 'Hinduism', 'Sikhism', 'Buddhism'];

  const filteredTemples = useMemo(() => {
    return TEMPLES.filter((temple) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = !q ||
        temple.name.toLowerCase().includes(q) ||
        temple.destinationName.toLowerCase().includes(q) ||
        temple.mainDeity.toLowerCase().includes(q) ||
        temple.summary.toLowerCase().includes(q);

      const matchesTradition = selectedTradition === 'All' || temple.tradition === selectedTradition;
      const matchesSenior = !seniorOnly || (temple.accessibility.wheelchairAvailable || temple.accessibility.seniorCitizenQueue);

      return matchesSearch && matchesTradition && matchesSenior;
    });
  }, [searchQuery, selectedTradition, seniorOnly]);

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#fef3c7] text-[#92400e] text-xs font-semibold">
          <Flame className="w-3.5 h-3.5 text-[#d97706]" />
          <span>Verified Temple Information Directory</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#2d1502] tracking-tight">
          Temples, Shrines & Sacred Abodes
        </h1>
        <p className="text-sm sm:text-base text-[#6b5242] leading-relaxed">
          Access factual Aarti schedules, online darshan booking portals, dress code mandates, and senior accessibility infrastructure.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-2xl p-5 border border-[#e5d5c5] shadow-xs space-y-4 mb-8">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9c8272]" />
            <input
              id="temple-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search temple by name, deity, or holy city (e.g. Mahakaleshwar, Balaji, Kashi, Shiva)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#e2d0bf] bg-[#fcf9f2] text-sm text-[#2d1502] placeholder-[#9c8272] focus:ring-2 focus:ring-[#d97706] focus:outline-hidden"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#9c8272]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center space-x-2">
            {traditions.map((t) => (
              <button
                key={t}
                onClick={() => setSelectedTradition(t)}
                className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                  selectedTradition === t
                    ? 'bg-[#800000] text-white font-semibold'
                    : 'bg-[#faf6ee] text-[#5c3d2e] border border-[#e5d5c5] hover:bg-[#faebd7]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-[#f4e8dc] flex items-center justify-between text-xs">
          <label className="flex items-center space-x-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={seniorOnly}
              onChange={(e) => setSeniorOnly(e.target.checked)}
              className="w-4 h-4 rounded text-[#800000] focus:ring-[#800000] border-[#d8c3b0]"
            />
            <span className="font-semibold text-[#800000] flex items-center gap-1">
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500/20" />
              <span>Senior Citizen / Wheelchair Accessible Only</span>
            </span>
          </label>

          <span className="text-[#8c7462]">
            Showing <strong>{filteredTemples.length}</strong> shrines
          </span>
        </div>
      </div>

      {/* Temples Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemples.map((temple) => (
          <div
            key={temple.id}
            id={`temple-card-${temple.slug}`}
            className="group bg-white rounded-2xl overflow-hidden border border-[#e8dacd] shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Photo & Badge */}
              <div className="relative aspect-16/10 bg-[#f4ece1] overflow-hidden">
                <img
                  src={temple.image}
                  alt={temple.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 card-gradient-overlay" />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md text-[11px] font-medium text-white border border-white/20 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-amber-300" />
                    {temple.destinationName}, {temple.state}
                  </span>

                  {temple.isVerified && (
                    <span className="px-2.5 py-1 rounded-full bg-emerald-700/80 backdrop-blur-md text-[10px] font-bold text-white flex items-center gap-1 border border-emerald-400/30">
                      <CheckCircle2 className="w-3 h-3" /> Verified
                    </span>
                  )}
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <p className="text-[11px] font-medium text-amber-200 mb-0.5">
                    Deity: {temple.mainDeity}
                  </p>
                  <h3 className="font-serif text-xl font-bold leading-tight">
                    {temple.name}
                  </h3>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 space-y-3">
                <p className="text-xs text-[#5c3d2e] line-clamp-2 leading-relaxed">
                  {temple.summary}
                </p>

                <div className="pt-3 border-t border-[#f2e7dc] space-y-2 text-xs text-[#735a4a]">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#d97706]" />
                      <span className="line-clamp-1">{temple.timings.split('(')[0]}</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[#8c7462]">
                      Aartis: <strong>{temple.aartiTimings.length} daily slots</strong>
                    </span>
                    <span className="font-semibold text-emerald-700">
                      {temple.entryFee.includes('Free') ? 'Free Entry' : 'Token Pass'}
                    </span>
                  </div>

                  <div className="p-2 rounded-lg bg-[#faf6ee] text-[11px] text-[#523827] flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                    <span className="line-clamp-1">
                      {temple.accessibility.wheelchairAvailable ? 'Wheelchairs & Ramps Available' : 'Standard walking paths'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-5 pt-0 flex items-center gap-2">
              <button
                onClick={() => onSelectTemple(temple.slug)}
                className="flex-1 py-2 px-3 rounded-xl border border-[#dcc1b1] bg-[#faf6ee] hover:bg-[#faebd7] text-xs font-semibold text-[#800000] text-center transition-colors"
              >
                Aarti, Dress Code & Rules
              </button>

              <button
                onClick={() => onPlanTripForTemple(temple.destinationName)}
                className="py-2 px-3.5 rounded-xl btn-saffron-primary text-xs font-semibold flex items-center justify-center gap-1 shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Plan</span>
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
