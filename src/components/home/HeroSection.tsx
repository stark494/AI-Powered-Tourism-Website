import React, { useState } from 'react';
import { 
  Search, 
  Sparkles, 
  MapPin, 
  Calendar, 
  Users, 
  ShieldCheck, 
  Heart, 
  ArrowRight,
  Flame,
  Sun,
  Compass
} from 'lucide-react';
import { DESTINATIONS } from '../../data/destinationsData';

interface HeroSectionProps {
  onPlanTrip: (params: {
    destination: string;
    fromLocation: string;
    durationDays: number;
    travelerType: string;
    seniorFriendly: boolean;
  }) => void;
  onSelectDestination: (slug: string) => void;
  onOpenAIChatWithPrompt: (prompt: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onPlanTrip,
  onSelectDestination,
  onOpenAIChatWithPrompt
}) => {
  const [destination, setDestination] = useState('Varanasi');
  const [fromLocation, setFromLocation] = useState('New Delhi');
  const [durationDays, setDurationDays] = useState(3);
  const [travelerType, setTravelerType] = useState('Family');
  const [seniorFriendly, setSeniorFriendly] = useState(true);

  const quickPills = [
    { label: '🛕 Kashi & Ayodhya (4 Days)', prompt: 'Plan a senior friendly 4-day Kashi and Ayodhya pilgrimage from Delhi' },
    { label: '🙏 Tirumala Balaji Special Darshan', prompt: 'How to plan a weekend Tirupati Balaji darshan for parents?' },
    { label: '🔱 Ujjain Mahakal & Bhasma Aarti', prompt: 'Tell me Bhasma Aarti timings and plan 2 days in Ujjain' },
    { label: '✨ Golden Temple & Langar Seva', prompt: 'Best 2-day itinerary for Amritsar Golden Temple and heritage walk' },
    { label: '☸️ Bodh Gaya Peaceful Meditation', prompt: 'Plan a 3-day quiet meditation retreat in Bodh Gaya' },
    { label: '🌊 Somnath & Dwarka Coastal Circuit', prompt: 'Plan 4-day Somnath Jyotirlinga and Dwarkadhish pilgrimage' }
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPlanTrip({
      destination,
      fromLocation,
      durationDays: Number(durationDays),
      travelerType,
      seniorFriendly
    });
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24">
      {/* Subtle sacred ambient background overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#FDFBF7] via-[#FDFBF7] to-[#FDFBF7]">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#D97706]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-12 left-10 w-80 h-80 bg-[#7C2D12]/5 rounded-full blur-3xl pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Eyebrow & Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#D97706]/15 border border-[#D97706]/30 text-[#B45309] text-[10px] uppercase tracking-widest font-bold shadow-2xs">
            <Flame className="w-3.5 h-3.5 text-[#D97706]" />
            <span>AI-Guided Sacred Pilgrimages & Spiritual Discovery</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2D241E] leading-[1.15] tracking-tight">
            Plan Your Pilgrimage with <br className="hidden sm:inline" />
            <span className="text-[#D97706] italic">
              Reverence & AI Intelligence
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#5D544D] max-w-2xl mx-auto leading-relaxed">
            Discover sacred temples, verified Aarti timings, zero-step senior routes, and customized day-by-day spiritual itineraries across India.
          </p>
        </div>

        {/* Master AI Travel Planner Card Bar */}
        <div className="mt-10 max-w-4xl mx-auto">
          <form 
            onSubmit={handleSearchSubmit}
            className="bg-white rounded-2xl p-5 sm:p-7 shadow-xl shadow-[#2D241E]/5 border border-[#E8E2D9] space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Field 1: Sacred Destination */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#9A8F85] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>Sacred Destination</span>
                </label>
                <select
                  id="hero-select-destination"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-[#E8E2D9] bg-[#FDFBF7] text-sm text-[#2D241E] font-medium focus:ring-1 focus:ring-[#D97706] focus:border-[#D97706] focus:outline-hidden"
                >
                  {DESTINATIONS.map((d) => (
                    <option key={d.id} value={d.name}>
                      {d.name} ({d.state})
                    </option>
                  ))}
                </select>
              </div>

              {/* Field 2: Starting From */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#9A8F85] flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>Leaving From</span>
                </label>
                <input
                  id="hero-input-from"
                  type="text"
                  value={fromLocation}
                  onChange={(e) => setFromLocation(e.target.value)}
                  placeholder="e.g. New Delhi, Mumbai"
                  className="w-full px-3 py-2.5 rounded-lg border border-[#E8E2D9] bg-[#FDFBF7] text-sm text-[#2D241E] font-medium focus:ring-1 focus:ring-[#D97706] focus:border-[#D97706] focus:outline-hidden"
                />
              </div>

              {/* Field 3: Duration */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#9A8F85] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>Duration</span>
                </label>
                <select
                  id="hero-select-duration"
                  value={durationDays}
                  onChange={(e) => setDurationDays(Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-lg border border-[#E8E2D9] bg-[#FDFBF7] text-sm text-[#2D241E] font-medium focus:ring-1 focus:ring-[#D97706] focus:border-[#D97706] focus:outline-hidden"
                >
                  <option value={1}>1 Day (Express Darshan)</option>
                  <option value={2}>2 Days (Weekend Yatra)</option>
                  <option value={3}>3 Days (Recommended)</option>
                  <option value={4}>4 Days (Deep Immersion)</option>
                  <option value={5}>5 Days (Multi-Circuit)</option>
                  <option value={7}>7 Days (Grand Pilgrimage)</option>
                </select>
              </div>

              {/* Field 4: Travelers */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#9A8F85] flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>Travelers</span>
                </label>
                <select
                  id="hero-select-travelers"
                  value={travelerType}
                  onChange={(e) => setTravelerType(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-[#E8E2D9] bg-[#FDFBF7] text-sm text-[#2D241E] font-medium focus:ring-1 focus:ring-[#D97706] focus:border-[#D97706] focus:outline-hidden"
                >
                  <option value="Family">Family with Elders</option>
                  <option value="Couple">Couple</option>
                  <option value="Solo">Solo Spiritual Seeker</option>
                  <option value="Seniors">Senior Citizen Group</option>
                  <option value="Group">Devotee Group</option>
                </select>
              </div>

            </div>

            {/* Bottom Row: Senior Friendly Toggle + Submit Action */}
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#E8E2D9]">
              <label className="flex items-center space-x-2.5 cursor-pointer select-none text-xs text-[#5D544D]">
                <input
                  id="hero-senior-toggle"
                  type="checkbox"
                  checked={seniorFriendly}
                  onChange={(e) => setSeniorFriendly(e.target.checked)}
                  className="w-4 h-4 rounded text-[#7C2D12] focus:ring-[#D97706] border-[#E8E2D9]"
                />
                <span className="font-medium flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500/20" />
                  <span>Senior-friendly focus (wheelchair ramps, golf carts, minimal stairs)</span>
                </span>
              </label>

              <button
                id="hero-submit-btn"
                type="submit"
                className="w-full sm:w-auto btn-saffron-primary px-6 py-2.5 rounded-lg font-bold text-xs uppercase tracking-widest flex items-center justify-center space-x-2 shadow-md"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>Generate Itinerary with AI</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </div>

          </form>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="mt-6 max-w-4xl mx-auto">
          <div className="flex items-center justify-center flex-wrap gap-2 text-xs">
            <span className="text-[#9A8F85] font-medium mr-1 flex items-center gap-1 text-[11px] uppercase tracking-wider">
              <Sparkles className="w-3 h-3 text-[#D97706]" /> Popular Yatras:
            </span>
            {quickPills.map((pill, idx) => (
              <button
                key={idx}
                onClick={() => onOpenAIChatWithPrompt(pill.prompt)}
                className="px-3.5 py-1.5 rounded-full bg-white hover:bg-[#FDFBF7] border border-[#E8E2D9] text-[#5D544D] transition-all hover:border-[#D97706] hover:text-[#7C2D12] shadow-2xs text-xs"
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        {/* Key Platform Trust Badges */}
        <div className="mt-14 max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-4 border border-[#E8E2D9] text-center space-y-1 shadow-2xs">
            <p className="font-serif text-2xl sm:text-3xl font-bold text-[#7C2D12]">50+ Shrines</p>
            <p className="text-xs text-[#5D544D]">Jyotirlingas & Char Dham</p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-[#E8E2D9] text-center space-y-1 shadow-2xs">
            <p className="font-serif text-2xl sm:text-3xl font-bold text-[#D97706]">100% Verified</p>
            <p className="text-xs text-[#5D544D]">Aarti Timings & Dress Code</p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-[#E8E2D9] text-center space-y-1 shadow-2xs">
            <p className="font-serif text-2xl sm:text-3xl font-bold text-[#B45309]">Senior Care</p>
            <p className="text-xs text-[#5D544D]">Ramps, Carts & Sugam Darshan</p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-[#E8E2D9] text-center space-y-1 shadow-2xs">
            <p className="font-serif text-2xl sm:text-3xl font-bold text-emerald-700">Gemini Powered</p>
            <p className="text-xs text-[#5D544D]">Personalized Devotional AI</p>
          </div>
        </div>

      </div>
    </section>
  );
};
