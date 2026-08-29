import React, { useState, useMemo } from 'react';
import { DESTINATIONS } from '../../data/destinationsData';
import { 
  Calculator, 
  Users, 
  Calendar, 
  MapPin, 
  Sparkles, 
  Train, 
  Hotel, 
  Utensils, 
  Compass, 
  Flame, 
  Info,
  CheckCircle2,
  Heart
} from 'lucide-react';

export const BudgetCalculator: React.FC = () => {
  const [selectedDestination, setSelectedDestination] = useState<string>('Varanasi');
  const [numDays, setNumDays] = useState<number>(3);
  const [numTravelers, setNumTravelers] = useState<number>(2);
  const [stayTier, setStayTier] = useState<'Dharamshala' | 'ComfortHotel' | 'Heritage'>('ComfortHotel');
  const [transitMode, setTransitMode] = useState<'Train' | 'Flight' | 'Cab'>('Train');
  const [includePooja, setIncludePooja] = useState<boolean>(true);

  // Dynamic cost calculation logic
  const breakdown = useMemo(() => {
    // 1. Long Distance Transport (per person return)
    let transitPerPerson = 2500; // Train AC 3-Tier
    if (transitMode === 'Flight') transitPerPerson = 9000;
    if (transitMode === 'Cab') transitPerPerson = 4500;
    const totalTransit = transitPerPerson * numTravelers;

    // 2. Stay (per night, assume 2 people per room)
    const numRooms = Math.ceil(numTravelers / 2);
    const nights = Math.max(1, numDays - 1);
    let roomRatePerNight = 2200; // Comfort
    if (stayTier === 'Dharamshala') roomRatePerNight = 800;
    if (stayTier === 'Heritage') roomRatePerNight = 5500;
    const totalStay = roomRatePerNight * nights * numRooms;

    // 3. Satvik Meals & Prasadam (per person per day)
    let mealPerDay = 550;
    if (stayTier === 'Dharamshala') mealPerDay = 300; // lots of temple annadanam
    if (stayTier === 'Heritage') mealPerDay = 1100;
    const totalFood = mealPerDay * numDays * numTravelers;

    // 4. Local Transit (e-rickshaws, boats, autos)
    const localDailyPerGroup = 700;
    const totalLocalTransit = localDailyPerGroup * numDays;

    // 5. Special Darshan passes, Poojas, & Temple offerings
    let poojaEstimate = 0;
    if (includePooja) {
      poojaEstimate = 1200 * numTravelers;
    }

    const grandTotal = totalTransit + totalStay + totalFood + totalLocalTransit + poojaEstimate;
    const perPerson = Math.round(grandTotal / numTravelers);

    return {
      transit: totalTransit,
      stay: totalStay,
      food: totalFood,
      localTransit: totalLocalTransit,
      pooja: poojaEstimate,
      grandTotal,
      perPerson
    };
  }, [numDays, numTravelers, stayTier, transitMode, includePooja]);

  return (
    <div className="py-10 max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#fef3c7] text-[#92400e] text-xs font-semibold">
          <Calculator className="w-3.5 h-3.5 text-[#d97706]" />
          <span>Yatra Expense & Budget Estimator</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#2d1502] tracking-tight">
          Estimate Your Pilgrimage Expenses
        </h1>
        <p className="text-xs sm:text-sm text-[#735a4a] max-w-xl mx-auto">
          Get transparent, realistic cost breakdowns for official temple accommodation, Vande Bharat trains, local e-rickshaws, and satvik dining.
        </p>
      </div>

      {/* Main Grid: Controls + Breakdown Display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Interactive Controls (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#e8dacd] shadow-sm space-y-6">
          
          {/* Destination */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#5c3d2e] flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#d97706]" />
              <span>Sacred Destination</span>
            </label>
            <select
              value={selectedDestination}
              onChange={(e) => setSelectedDestination(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#e2d0bf] bg-[#fcf9f2] text-sm text-[#2d1502] font-medium focus:ring-2 focus:ring-[#d97706] focus:outline-hidden"
            >
              {DESTINATIONS.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name} ({d.state})
                </option>
              ))}
            </select>
          </div>

          {/* Number of Travelers & Days Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Travelers */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-[#5c3d2e]">
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-[#d97706]" /> Devotees
                </span>
                <span className="text-[#800000] font-bold">{numTravelers} Person(s)</span>
              </div>
              <input
                type="range"
                min={1}
                max={12}
                value={numTravelers}
                onChange={(e) => setNumTravelers(Number(e.target.value))}
                className="w-full accent-[#800000]"
              />
            </div>

            {/* Days */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-[#5c3d2e]">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#d97706]" /> Trip Length
                </span>
                <span className="text-[#800000] font-bold">{numDays} Days</span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={numDays}
                onChange={(e) => setNumDays(Number(e.target.value))}
                className="w-full accent-[#800000]"
              />
            </div>

          </div>

          {/* Stay Accommodation Tier */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#5c3d2e] flex items-center gap-1">
              <Hotel className="w-3.5 h-3.5 text-[#d97706]" />
              <span>Accommodation Style</span>
            </label>
            <div className="grid grid-cols-3 gap-2 text-center">
              {[
                { id: 'Dharamshala', label: 'Dharamshala', desc: '₹800/nt' },
                { id: 'ComfortHotel', label: 'Comfort Hotel', desc: '₹2,200/nt' },
                { id: 'Heritage', label: 'Heritage Haveli', desc: '₹5,500/nt' }
              ].map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setStayTier(tier.id as any)}
                  className={`p-3 rounded-xl border text-xs font-semibold transition-all ${
                    stayTier === tier.id
                      ? 'bg-[#800000] text-white border-[#800000] shadow-xs'
                      : 'bg-[#faf6ee] text-[#4a3528] border-[#e5d5c5] hover:bg-[#faebd7]'
                  }`}
                >
                  <p className="font-bold">{tier.label}</p>
                  <p className={`text-[10px] ${stayTier === tier.id ? 'text-amber-200' : 'text-[#8c7462]'}`}>
                    {tier.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Transit Mode */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#5c3d2e] flex items-center gap-1">
              <Train className="w-3.5 h-3.5 text-[#d97706]" />
              <span>Intercity Travel Mode</span>
            </label>
            <div className="grid grid-cols-3 gap-2 text-center">
              {[
                { id: 'Train', label: 'Train / Vande Bharat', desc: 'Economy & Fast' },
                { id: 'Cab', label: 'Private AC Cab', desc: 'Door to Door' },
                { id: 'Flight', label: 'Direct Flight', desc: 'Fastest' }
              ].map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setTransitMode(mode.id as any)}
                  className={`p-3 rounded-xl border text-xs font-semibold transition-all ${
                    transitMode === mode.id
                      ? 'bg-[#800000] text-white border-[#800000] shadow-xs'
                      : 'bg-[#faf6ee] text-[#4a3528] border-[#e5d5c5] hover:bg-[#faebd7]'
                  }`}
                >
                  <p className="font-bold">{mode.label}</p>
                  <p className={`text-[10px] ${transitMode === mode.id ? 'text-amber-200' : 'text-[#8c7462]'}`}>
                    {mode.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Special Poojas & VIP Passes */}
          <label className="flex items-center space-x-3 p-3.5 rounded-xl bg-[#faf6ee] border border-[#ebdccf] cursor-pointer">
            <input
              type="checkbox"
              checked={includePooja}
              onChange={(e) => setIncludePooja(e.target.checked)}
              className="w-4 h-4 rounded text-[#800000] focus:ring-[#800000] border-[#d8c3b0]"
            />
            <div className="text-xs text-[#523827]">
              <span className="font-bold text-[#800000] block">Include VIP Sugam Darshan & Vedic Pooja Offerings</span>
              <span>Allocates ~₹1,200 per person for special passes, flowers, and holy prasad.</span>
            </div>
          </label>

        </div>

        {/* Right Column: Visual Breakdown & Grand Total (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Main Total Card */}
          <div className="bg-gradient-to-br from-[#2a170d] to-[#1a0f09] rounded-3xl p-6 sm:p-8 text-white border border-[#52331f] shadow-xl space-y-6">
            
            <div className="space-y-1">
              <span className="text-xs text-[#e0c8b6] font-medium">Estimated Total Budget</span>
              <p className="font-serif text-4xl font-bold text-amber-300">
                ₹{breakdown.grandTotal.toLocaleString('en-IN')}
              </p>
              <p className="text-xs text-[#c7aa96]">
                Approx. <strong>₹{breakdown.perPerson.toLocaleString('en-IN')}</strong> per person ({numTravelers} devotees)
              </p>
            </div>

            {/* Visual breakdown list */}
            <div className="space-y-3 pt-4 border-t border-white/15 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#ebd7c8] flex items-center gap-1.5">
                  <Train className="w-3.5 h-3.5 text-blue-400" /> Intercity Transit:
                </span>
                <span className="font-semibold text-white">₹{breakdown.transit.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[#ebd7c8] flex items-center gap-1.5">
                  <Hotel className="w-3.5 h-3.5 text-amber-400" /> Accommodation ({Math.max(1, numDays - 1)} Nights):
                </span>
                <span className="font-semibold text-white">₹{breakdown.stay.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[#ebd7c8] flex items-center gap-1.5">
                  <Utensils className="w-3.5 h-3.5 text-emerald-400" /> Satvik Meals & Prasadam:
                </span>
                <span className="font-semibold text-white">₹{breakdown.food.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[#ebd7c8] flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-purple-400" /> Local Transit & Autos:
                </span>
                <span className="font-semibold text-white">₹{breakdown.localTransit.toLocaleString('en-IN')}</span>
              </div>

              {includePooja && (
                <div className="flex items-center justify-between">
                  <span className="text-[#ebd7c8] flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-rose-400" /> VIP Passes & Offerings:
                  </span>
                  <span className="font-semibold text-white">₹{breakdown.pooja.toLocaleString('en-IN')}</span>
                </div>
              )}
            </div>

            {/* Progress Bar proportion */}
            <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden flex">
              <div style={{ width: `${(breakdown.transit / breakdown.grandTotal) * 100}%` }} className="bg-blue-400 h-full" title="Transit" />
              <div style={{ width: `${(breakdown.stay / breakdown.grandTotal) * 100}%` }} className="bg-amber-400 h-full" title="Stay" />
              <div style={{ width: `${(breakdown.food / breakdown.grandTotal) * 100}%` }} className="bg-emerald-400 h-full" title="Food" />
              <div style={{ width: `${(breakdown.localTransit / breakdown.grandTotal) * 100}%` }} className="bg-purple-400 h-full" title="Local" />
              {includePooja && (
                <div style={{ width: `${(breakdown.pooja / breakdown.grandTotal) * 100}%` }} className="bg-rose-400 h-full" title="Pooja" />
              )}
            </div>

          </div>

          {/* Devotee Money Saving Tips */}
          <div className="bg-[#faf6ee] rounded-2xl p-5 border border-[#e8dacd] space-y-2 text-xs text-[#5c3d2e]">
            <h4 className="font-serif text-sm font-bold text-[#800000] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>YatraAI Cost-Saving Tips</span>
            </h4>
            <p>
              • <strong>Free Nitya Annadanam:</strong> Most major shrines (Tirupati, Amritsar, Kashi) offer complimentary clean sanctified meals to all pilgrims.
            </p>
            <p>
              • <strong>Official Trust Niwas:</strong> Booking directly through official temple portals (TTD, Shri Kashi Vishwanath) is 40-60% cheaper than commercial hotels.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
