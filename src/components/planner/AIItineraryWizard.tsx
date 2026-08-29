import React, { useState } from 'react';
import { DESTINATIONS } from '../../data/destinationsData';
import { PilgrimageItinerary } from '../../types';
import { aiService, GenerateItineraryParams } from '../../services/aiService';
import { 
  Sparkles, 
  MapPin, 
  Calendar, 
  Users, 
  Heart, 
  Compass, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Clock, 
  Loader2, 
  DollarSign,
  ShieldCheck,
  Flame,
  CheckCircle2
} from 'lucide-react';

interface AIItineraryWizardProps {
  onItineraryGenerated: (itinerary: PilgrimageItinerary) => void;
  initialDestination?: string;
  initialFrom?: string;
  initialDays?: number;
  initialTravelerType?: string;
  initialSeniorFriendly?: boolean;
}

export const AIItineraryWizard: React.FC<AIItineraryWizardProps> = ({
  onItineraryGenerated,
  initialDestination,
  initialFrom = 'New Delhi',
  initialDays = 3,
  initialTravelerType = 'Family',
  initialSeniorFriendly = true
}) => {
  const [step, setStep] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingPhase, setLoadingPhase] = useState<string>('Connecting to YatraAI Engine...');

  // Form State
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>(
    initialDestination ? [initialDestination] : ['Varanasi']
  );
  const [fromLocation, setFromLocation] = useState<string>(initialFrom);
  const [durationDays, setDurationDays] = useState<number>(initialDays);
  const [travelerType, setTravelerType] = useState<string>(initialTravelerType);
  const [numTravelers, setNumTravelers] = useState<number>(2);
  const [budgetPace, setBudgetPace] = useState<'Modest' | 'Comfort' | 'Premium'>('Comfort');
  const [seniorFriendly, setSeniorFriendly] = useState<boolean>(initialSeniorFriendly);
  const [withChildren, setWithChildren] = useState<boolean>(false);
  
  const [preferences, setPreferences] = useState<string[]>([
    'Temple Darshan',
    'Evening Ganga Aarti',
    'Satvik Food'
  ]);

  const availablePreferences = [
    'Temple Darshan',
    'Evening Ganga Aarti',
    'Satvik Food',
    'Zero Stairs / Wheelchair',
    'Heritage & History',
    'Silent Meditation / Ashram',
    'Langar Seva',
    'Holy River Bathing (Snan)',
    'Scenic Riverfront Walks',
    'Vedic Chanting & Poojas'
  ];

  const toggleDestination = (destName: string) => {
    if (selectedDestinations.includes(destName)) {
      if (selectedDestinations.length > 1) {
        setSelectedDestinations(selectedDestinations.filter(d => d !== destName));
      }
    } else {
      setSelectedDestinations([...selectedDestinations, destName]);
    }
  };

  const togglePreference = (pref: string) => {
    if (preferences.includes(pref)) {
      setPreferences(preferences.filter(p => p !== pref));
    } else {
      setPreferences([...preferences, pref]);
    }
  };

  const handleGenerate = async () => {
    setLoading(true);
    setLoadingPhase('Analyzing sacred circuits and deity auspicious timings...');
    
    setTimeout(() => {
      setLoadingPhase('Integrating verified Aarti slots & Sugam Darshan queues...');
    }, 1200);

    setTimeout(() => {
      setLoadingPhase('Optimizing transit routes, Satvik dining & rest intervals...');
    }, 2400);

    try {
      const params: GenerateItineraryParams = {
        tripTitle: `${durationDays}-Day Sacred ${selectedDestinations.join(' & ')} Pilgrimage`,
        fromLocation,
        destinationNames: selectedDestinations,
        durationDays,
        travelerType: travelerType as any,
        numTravelers,
        budgetPace,
        seniorFriendly,
        withChildren,
        preferences
      };

      const result = await aiService.generateItinerary(params);
      onItineraryGenerated(result);
    } catch (e) {
      console.error('Failed to generate', e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6">
      
      {/* Wizard Header */}
      <div className="text-center space-y-3 mb-8">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#fef3c7] text-[#92400e] text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-[#d97706]" />
          <span>AI Pilgrimage Architect</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#2d1502] tracking-tight">
          Personalized Pilgrimage Planner
        </h1>
        <p className="text-xs sm:text-sm text-[#735a4a] max-w-xl mx-auto">
          Tell us about your sacred travel desires, family members, and pace. Our AI will craft an authentic day-by-day yatra timeline.
        </p>

        {/* Step Progress Bar */}
        <div className="max-w-md mx-auto pt-4">
          <div className="flex items-center justify-between text-xs font-semibold text-[#8c7462] mb-2">
            <span className={step >= 1 ? 'text-[#800000]' : ''}>1. Destinations</span>
            <span className={step >= 2 ? 'text-[#800000]' : ''}>2. Duration</span>
            <span className={step >= 3 ? 'text-[#800000]' : ''}>3. Travelers</span>
            <span className={step >= 4 ? 'text-[#800000]' : ''}>4. Preferences</span>
          </div>
          <div className="w-full h-2 bg-[#ebdccf] rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#d35400] to-[#800000] transition-all duration-300 rounded-full"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Wizard Form Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#e8dacd] shadow-xl space-y-8 min-h-[420px] flex flex-col justify-between">
        
        {/* Loading Overlay */}
        {loading ? (
          <div className="py-16 text-center space-y-6 animate-pulse">
            <div className="relative w-20 h-20 mx-auto">
              <div className="w-20 h-20 rounded-full border-4 border-[#fde68a] border-t-[#d35400] animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Flame className="w-8 h-8 text-[#d35400]" />
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-2xl font-bold text-[#2d1502]">
                Crafting Your Sacred Pilgrimage...
              </h3>
              <p className="text-sm text-[#735a4a] font-medium">
                {loadingPhase}
              </p>
            </div>

            <div className="max-w-xs mx-auto text-xs text-[#8c7462] bg-[#faf6ee] p-3 rounded-xl border border-[#ebdccf]">
              ✨ Applying senior citizen zero-step rules & verified Aarti schedules.
            </div>
          </div>
        ) : (
          <>
            {/* Step 1: Sacred Destinations & Origin */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#2d1502]">
                    Where would you like to travel?
                  </h2>
                  <p className="text-xs text-[#735a4a]">
                    Select one or multiple sacred destinations to create your circuit.
                  </p>
                </div>

                {/* Origin Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#5c3d2e] flex items-center gap-1">
                    <Compass className="w-3.5 h-3.5 text-[#d97706]" />
                    <span>Your Starting City / Departure Point</span>
                  </label>
                  <input
                    type="text"
                    value={fromLocation}
                    onChange={(e) => setFromLocation(e.target.value)}
                    placeholder="e.g. New Delhi, Mumbai, Bengaluru, Chennai..."
                    className="w-full px-4 py-2.5 rounded-xl border border-[#e2d0bf] bg-[#fcf9f2] text-sm text-[#2d1502] font-medium focus:ring-2 focus:ring-[#d97706] focus:outline-hidden"
                  />
                </div>

                {/* Destinations Grid */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-[#5c3d2e] flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#d97706]" />
                    <span>Choose Sacred Pilgrimages (Multi-select allowed)</span>
                  </label>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                    {DESTINATIONS.map((d) => {
                      const isSelected = selectedDestinations.includes(d.name);
                      return (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => toggleDestination(d.name)}
                          className={`p-3 rounded-xl text-left border text-xs font-semibold transition-all flex flex-col justify-between space-y-1 ${
                            isSelected
                              ? 'bg-[#800000] text-white border-[#800000] shadow-2xs'
                              : 'bg-[#faf6ee] text-[#4a3528] border-[#e5d5c5] hover:bg-[#faebd7]'
                          }`}
                        >
                          <span className="line-clamp-1">{d.name}</span>
                          <span className={`text-[10px] ${isSelected ? 'text-amber-200' : 'text-[#8c7462]'}`}>
                            {d.state}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>
            )}

            {/* Step 2: Duration & Dates */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#2d1502]">
                    How many days will your pilgrimage last?
                  </h2>
                  <p className="text-xs text-[#735a4a]">
                    Select your total travel duration for pacing and daily itinerary synthesis.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { days: 1, title: '1 Day', subtitle: 'Express Darshan' },
                    { days: 2, title: '2 Days', subtitle: 'Weekend Yatra' },
                    { days: 3, title: '3 Days', subtitle: 'Recommended Pacing' },
                    { days: 4, title: '4 Days', subtitle: 'Deep Immersion' },
                    { days: 5, title: '5 Days', subtitle: 'Circuit Yatra' },
                    { days: 7, title: '7 Days', subtitle: 'Complete Heritage' }
                  ].map((item) => {
                    const isSelected = durationDays === item.days;
                    return (
                      <button
                        key={item.days}
                        type="button"
                        onClick={() => setDurationDays(item.days)}
                        className={`p-4 rounded-2xl border text-center transition-all ${
                          isSelected
                            ? 'bg-[#800000] text-white border-[#800000] shadow-md'
                            : 'bg-[#faf6ee] text-[#4a3528] border-[#e5d5c5] hover:bg-[#faebd7]'
                        }`}
                      >
                        <p className="font-serif text-2xl font-bold">{item.title}</p>
                        <p className={`text-xs mt-1 ${isSelected ? 'text-amber-200' : 'text-[#735a4a]'}`}>
                          {item.subtitle}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="p-4 rounded-2xl bg-[#faf6ee] border border-[#ebdccf] flex items-center justify-between text-xs text-[#5c3d2e]">
                  <span>Destinations selected: <strong>{selectedDestinations.join(', ')}</strong></span>
                  <span>Origin: <strong>{fromLocation}</strong></span>
                </div>
              </div>
            )}

            {/* Step 3: Travelers Profile & Budget Pace */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#2d1502]">
                    Who is traveling on this sacred journey?
                  </h2>
                  <p className="text-xs text-[#735a4a]">
                    Helps the AI configure senior citizen queues, battery buggies, and family accommodations.
                  </p>
                </div>

                {/* Traveler Types */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: 'Family', label: 'Family with Elders', icon: Users },
                    { id: 'Seniors', label: 'Senior Group', icon: Heart },
                    { id: 'Couple', label: 'Couple', icon: Users },
                    { id: 'Solo', label: 'Solo Seeker', icon: Sparkles }
                  ].map((t) => {
                    const Icon = t.icon;
                    const isSelected = travelerType === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTravelerType(t.id)}
                        className={`p-4 rounded-xl border text-center transition-all ${
                          isSelected
                            ? 'bg-[#800000] text-white border-[#800000] shadow-sm'
                            : 'bg-[#faf6ee] text-[#4a3528] border-[#e5d5c5] hover:bg-[#faebd7]'
                        }`}
                      >
                        <Icon className="w-5 h-5 mx-auto mb-1.5" />
                        <span className="text-xs font-bold block">{t.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Number of Travelers Counter */}
                <div className="p-4 rounded-xl bg-[#faf6ee] border border-[#ebdccf] flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-[#2d1502]">Number of Devotees</p>
                    <p className="text-[11px] text-[#735a4a]">Total count of passengers</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={() => setNumTravelers(Math.max(1, numTravelers - 1))}
                      className="w-8 h-8 rounded-lg bg-white border border-[#dcc1b1] font-bold text-sm text-[#4a3528]"
                    >
                      -
                    </button>
                    <span className="font-serif text-lg font-bold text-[#2d1502] w-6 text-center">
                      {numTravelers}
                    </span>
                    <button
                      type="button"
                      onClick={() => setNumTravelers(numTravelers + 1)}
                      className="w-8 h-8 rounded-lg bg-white border border-[#dcc1b1] font-bold text-sm text-[#4a3528]"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Budget Pace */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-[#5c3d2e] block">
                    Budget & Accommodation Comfort Tier
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'Modest', label: 'Modest', sub: 'Dharamshalas & Yatri Niwas' },
                      { id: 'Comfort', label: 'Comfort', sub: '3-Star Hotels / AC Niwas' },
                      { id: 'Premium', label: 'Premium', sub: 'Heritage Stays & Luxury Haveli' }
                    ].map((b) => {
                      const isSelected = budgetPace === b.id;
                      return (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => setBudgetPace(b.id as any)}
                          className={`p-3 rounded-xl border text-center transition-all ${
                            isSelected
                              ? 'bg-[#800000] text-white border-[#800000] shadow-sm'
                              : 'bg-[#faf6ee] text-[#4a3528] border-[#e5d5c5] hover:bg-[#faebd7]'
                          }`}
                        >
                          <p className="font-bold text-xs">{b.label}</p>
                          <p className={`text-[10px] mt-0.5 ${isSelected ? 'text-amber-200' : 'text-[#8c7462]'}`}>
                            {b.sub}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Senior Citizen Toggle */}
                <label className="flex items-center space-x-3 p-3.5 rounded-xl bg-[#fff8f0] border border-[#fbd38d] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={seniorFriendly}
                    onChange={(e) => setSeniorFriendly(e.target.checked)}
                    className="w-4 h-4 rounded text-[#d35400] focus:ring-[#d35400] border-[#d8c3b0]"
                  />
                  <div className="text-xs text-[#523827]">
                    <span className="font-bold text-[#800000] block flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500/20" />
                      Prioritize Senior-Citizen Accessibility
                    </span>
                    <span>Includes zero-step paths, battery carts, seated Aarti viewing, and rest intervals.</span>
                  </div>
                </label>

              </div>
            )}

            {/* Step 4: Spiritual Preferences & AI Generation */}
            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#2d1502]">
                    Spiritual Focus & Special Preferences
                  </h2>
                  <p className="text-xs text-[#735a4a]">
                    Select rituals and experiences you'd love to include in your personalized plan.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {availablePreferences.map((pref) => {
                    const isSelected = preferences.includes(pref);
                    return (
                      <button
                        key={pref}
                        type="button"
                        onClick={() => togglePreference(pref)}
                        className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all flex items-center justify-between ${
                          isSelected
                            ? 'bg-[#800000] text-white border-[#800000] shadow-2xs'
                            : 'bg-[#faf6ee] text-[#4a3528] border-[#e5d5c5] hover:bg-[#faebd7]'
                        }`}
                      >
                        <span>{pref}</span>
                        {isSelected && <Check className="w-4 h-4 text-amber-300 shrink-0 ml-1" />}
                      </button>
                    );
                  })}
                </div>

                {/* Summary Box */}
                <div className="p-4 rounded-2xl bg-[#faf6ee] border border-[#ebdccf] space-y-2 text-xs text-[#5c3d2e]">
                  <div className="font-bold text-[#2d1502] flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#d97706]" />
                    <span>Yatra Summary for AI Synthesis</span>
                  </div>
                  <p>
                    <strong>{durationDays} Days</strong> in <strong>{selectedDestinations.join(' & ')}</strong> from <strong>{fromLocation}</strong> for <strong>{numTravelers} travelers ({travelerType})</strong> at <strong>{budgetPace} pace</strong>.
                  </p>
                  {seniorFriendly && (
                    <p className="text-emerald-700 font-semibold">
                      ✓ Senior Citizen Accessibility Protocol Enabled
                    </p>
                  )}
                </div>

              </div>
            )}

            {/* Bottom Actions Buttons */}
            <div className="pt-6 border-t border-[#f2e7dc] flex items-center justify-between">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-4 py-2.5 rounded-xl border border-[#dcc1b1] bg-[#faf6ee] hover:bg-[#faebd7] text-xs font-semibold text-[#5c3d2e] flex items-center gap-1.5 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
              ) : (
                <div />
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  className="btn-saffron-primary px-6 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-md"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleGenerate}
                  className="btn-saffron-primary px-8 py-3 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg hover:scale-102 transition-transform"
                >
                  <Sparkles className="w-4 h-4 text-white" />
                  <span>Synthesize Pilgrimage Itinerary</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
              )}
            </div>
          </>
        )}

      </div>

    </div>
  );
};
