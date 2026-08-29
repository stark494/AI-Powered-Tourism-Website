import React, { useState, useMemo } from 'react';
import { DESTINATIONS } from '../../data/destinationsData';
import { Destination, ReligionTradition, DestinationCategory } from '../../types';
import { 
  Search, 
  MapPin, 
  Calendar, 
  Heart, 
  Sparkles, 
  Filter, 
  ArrowRight, 
  SlidersHorizontal,
  X,
  Compass,
  CheckCircle2
} from 'lucide-react';

interface DestinationExplorerProps {
  onSelectDestination: (slug: string) => void;
  onPlanTripForDestination: (destName: string) => void;
  favoriteSlugs: string[];
  onToggleFavorite: (slug: string) => void;
  initialTradition?: string;
}

export const DestinationExplorer: React.FC<DestinationExplorerProps> = ({
  onSelectDestination,
  onPlanTripForDestination,
  favoriteSlugs,
  onToggleFavorite,
  initialTradition = 'All'
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTradition, setSelectedTradition] = useState<string>(initialTradition);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedState, setSelectedState] = useState<string>('All');
  const [seniorOnly, setSeniorOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'popularity' | 'duration' | 'name'>('popularity');

  // Extract unique states
  const states = useMemo(() => {
    const s = new Set(DESTINATIONS.map(d => d.state));
    return ['All', ...Array.from(s).sort()];
  }, []);

  const traditions: (ReligionTradition | 'All')[] = [
    'All',
    'Hinduism',
    'Buddhism',
    'Sikhism',
    'Jainism',
    'Sufism',
    'Multi-Faith'
  ];

  const categories: (DestinationCategory | 'All')[] = [
    'All',
    'Jyotirlingas',
    'Char Dham',
    'Ancient Temples',
    'Sacred Rivers & Ghats',
    'Ashrams & Retreats',
    'Hill Shrines',
    'Heritage Pilgrimage'
  ];

  const filtered = useMemo(() => {
    return DESTINATIONS.filter(dest => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = !q ||
        dest.name.toLowerCase().includes(q) ||
        dest.state.toLowerCase().includes(q) ||
        dest.tagline.toLowerCase().includes(q) ||
        dest.tags.some(t => t.toLowerCase().includes(q)) ||
        dest.religiousSignificance.toLowerCase().includes(q);

      const matchesTradition = selectedTradition === 'All' || dest.traditions.includes(selectedTradition as ReligionTradition);
      const matchesCategory = selectedCategory === 'All' || dest.categories.includes(selectedCategory as DestinationCategory);
      const matchesState = selectedState === 'All' || dest.state === selectedState;
      const matchesSenior = !seniorOnly || dest.seniorFriendlyScore >= 4;

      return matchesSearch && matchesTradition && matchesCategory && matchesState && matchesSenior;
    }).sort((a, b) => {
      if (sortBy === 'popularity') return b.popularityScore - a.popularityScore;
      if (sortBy === 'duration') return a.idealDurationDays - b.idealDurationDays;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });
  }, [searchQuery, selectedTradition, selectedCategory, selectedState, seniorOnly, sortBy]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedTradition('All');
    setSelectedCategory('All');
    setSelectedState('All');
    setSeniorOnly(false);
  };

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
        <span className="text-xs font-semibold text-[#800000] uppercase tracking-wider">
          Sacred Geography of India
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#2d1502] tracking-tight">
          Explore Pilgrimage Destinations
        </h1>
        <p className="text-sm sm:text-base text-[#6b5242] leading-relaxed">
          From ancient Himalayan shrines to coastal Jyotirlingas, riverfront ghats, and spiritual retreats across all traditions.
        </p>
      </div>

      {/* Main Search & Filter Control Bar */}
      <div className="bg-white rounded-2xl p-5 border border-[#e5d5c5] shadow-sm space-y-4 mb-8">
        
        {/* Row 1: Search Input & Sort */}
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9c8272]" />
            <input
              id="destinations-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by city, temple name, state, deity (e.g. Kashi, Shiva, Ram Mandir, Langar)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#e2d0bf] bg-[#fcf9f2] text-sm text-[#2d1502] placeholder-[#9c8272] focus:ring-2 focus:ring-[#d97706] focus:outline-hidden"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#9c8272] hover:text-[#2d1502]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center space-x-2 text-xs text-[#735a4a]">
              <span className="whitespace-nowrap font-medium">Sort by:</span>
              <select
                id="destinations-sort-select"
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="px-3 py-2 rounded-xl border border-[#e2d0bf] bg-[#fcf9f2] text-xs font-semibold text-[#2d1502] focus:ring-2 focus:ring-[#d97706] focus:outline-hidden"
              >
                <option value="popularity">Most Revered</option>
                <option value="duration">Trip Duration</option>
                <option value="name">Alphabetical</option>
              </select>
            </div>
          </div>
        </div>

        {/* Row 2: Tradition Filter Tabs */}
        <div className="flex items-center space-x-1.5 overflow-x-auto pb-1">
          <span className="text-xs font-semibold text-[#735a4a] mr-1 whitespace-nowrap">Tradition:</span>
          {traditions.map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTradition(t)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                selectedTradition === t
                  ? 'bg-[#800000] text-white shadow-2xs font-semibold'
                  : 'bg-[#faf6ee] text-[#5c3d2e] border border-[#e5d5c5] hover:bg-[#faebd7]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Row 3: Category & State Dropdowns & Senior Toggle */}
        <div className="pt-3 border-t border-[#f4e8dc] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            {/* Category */}
            <div className="flex items-center space-x-1.5">
              <span className="text-[#735a4a] font-medium">Category:</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg border border-[#e2d0bf] bg-[#fcf9f2] text-xs text-[#2d1502]"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* State */}
            <div className="flex items-center space-x-1.5">
              <span className="text-[#735a4a] font-medium">State:</span>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg border border-[#e2d0bf] bg-[#fcf9f2] text-xs text-[#2d1502]"
              >
                {states.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Senior friendly toggle */}
          <div className="flex items-center gap-4">
            <label className="flex items-center space-x-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={seniorOnly}
                onChange={(e) => setSeniorOnly(e.target.checked)}
                className="w-4 h-4 rounded text-[#800000] focus:ring-[#800000] border-[#d8c3b0]"
              />
              <span className="text-xs font-semibold text-[#800000] flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500/20" />
                <span>High Senior Accessibility (Score 4-5)</span>
              </span>
            </label>

            {(searchQuery || selectedTradition !== 'All' || selectedCategory !== 'All' || selectedState !== 'All' || seniorOnly) && (
              <button
                onClick={clearFilters}
                className="text-xs text-[#800000] underline font-medium hover:text-[#b45309]"
              >
                Reset All Filters
              </button>
            )}
          </div>
        </div>

      </div>

      {/* Results Header Count */}
      <div className="flex items-center justify-between mb-6 text-xs text-[#735a4a]">
        <span>Showing <strong>{filtered.length}</strong> sacred destinations</span>
      </div>

      {/* Destination Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-[#e8dacd] space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#fef3c7] mx-auto flex items-center justify-center text-[#92400e]">
            <Compass className="w-8 h-8" />
          </div>
          <h3 className="font-serif text-xl font-bold text-[#2d1502]">
            No destinations found matching your filters
          </h3>
          <p className="text-xs text-[#735a4a] max-w-md mx-auto">
            Try adjusting your search keywords or clearing some filters to explore all sacred circuits.
          </p>
          <button
            onClick={clearFilters}
            className="btn-saffron-primary px-5 py-2 rounded-xl text-xs font-semibold"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((dest) => {
            const isFav = favoriteSlugs.includes(dest.slug) || favoriteSlugs.includes(dest.id);
            return (
              <div
                key={dest.id}
                className="group bg-white rounded-2xl overflow-hidden border border-[#e8dacd] shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                {/* Photo & Overlay */}
                <div className="relative aspect-16/10 overflow-hidden bg-[#f4ece1]">
                  <img
                    src={dest.heroImage}
                    alt={dest.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 card-gradient-overlay" />

                  {/* Header badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md text-[11px] font-medium text-white border border-white/20 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-amber-300" />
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
                    >
                      <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-white' : ''}`} />
                    </button>
                  </div>

                  {/* Title overlay */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <p className="text-[11px] font-medium text-amber-200 flex items-center gap-1 mb-0.5">
                      {dest.traditions.join(' • ')}
                    </p>
                    <h2 className="font-serif text-2xl font-bold leading-tight">
                      {dest.name}
                    </h2>
                  </div>
                </div>

                {/* Body Details */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <p className="text-xs text-[#5c3d2e] line-clamp-2 leading-relaxed">
                      {dest.tagline}
                    </p>

                    {/* Tag badges */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {dest.tags.slice(0, 3).map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-[#faf6ee] border border-[#e8dacd] text-[10px] text-[#735a4a] font-medium"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* Highlights */}
                    <div className="mt-4 pt-3 border-t border-[#f2e7dc] space-y-1.5 text-xs text-[#735a4a]">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#d97706]" />
                          <span>{dest.idealDurationDays} Days Ideal Yatra</span>
                        </span>
                        <span className="text-[#27ae60] font-medium flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Senior Score: {dest.seniorFriendlyScore}/5</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 flex items-center gap-2">
                    <button
                      onClick={() => onSelectDestination(dest.slug)}
                      className="flex-1 py-2 px-3 rounded-xl border border-[#dcc1b1] bg-[#faf6ee] hover:bg-[#faebd7] text-xs font-semibold text-[#800000] text-center transition-colors"
                    >
                      Shrine Details & Guide
                    </button>

                    <button
                      onClick={() => onPlanTripForDestination(dest.name)}
                      className="py-2 px-3.5 rounded-xl btn-saffron-primary text-xs font-semibold flex items-center justify-center gap-1 shadow-xs"
                      title="Generate Itinerary"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Plan Yatra</span>
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
