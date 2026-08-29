import React, { useState } from 'react';
import { PilgrimageItinerary, ActivityItem } from '../../types';
import { 
  Sparkles, 
  MapPin, 
  Clock, 
  Heart, 
  Calendar, 
  Share2, 
  Download, 
  Bookmark, 
  Flame, 
  ShieldCheck, 
  Check, 
  Printer, 
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Utensils,
  Car,
  Compass
} from 'lucide-react';
import { aiService } from '../../services/aiService';

interface ItineraryTimelineProps {
  itinerary: PilgrimageItinerary;
  onSaveTrip: (itinerary: PilgrimageItinerary) => void;
  isSaved: boolean;
  onBackToWizard: () => void;
  onOpenAIChatWithPrompt: (prompt: string) => void;
}

export const ItineraryTimeline: React.FC<ItineraryTimelineProps> = ({
  itinerary: initialItinerary,
  onSaveTrip,
  isSaved,
  onBackToWizard,
  onOpenAIChatWithPrompt
}) => {
  const [itinerary, setItinerary] = useState<PilgrimageItinerary>(initialItinerary);
  const [expandedDays, setExpandedDays] = useState<number[]>([1]);
  const [modifying, setModifying] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const toggleDay = (dayNum: number) => {
    if (expandedDays.includes(dayNum)) {
      setExpandedDays(expandedDays.filter(d => d !== dayNum));
    } else {
      setExpandedDays([...expandedDays, dayNum]);
    }
  };

  const expandAll = () => {
    setExpandedDays(itinerary.days.map(d => d.dayNumber));
  };

  const collapseAll = () => {
    setExpandedDays([]);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  // AI Refinement Handlers
  const handleRefine = async (instruction: string) => {
    setModifying(true);
    try {
      const updated = await aiService.refineItinerary(itinerary, instruction);
      setItinerary(updated);
      setExpandedDays(updated.days.map(d => d.dayNumber));
    } catch (e) {
      console.error('Refine failed', e);
    } finally {
      setModifying(false);
    }
  };

  const getActivityIcon = (category: string) => {
    switch (category) {
      case 'Darshan':
      case 'Ritual':
      case 'Spiritual Discourse':
        return <Flame className="w-4 h-4 text-[#d97706]" />;
      case 'Satvik Meal':
        return <Utensils className="w-4 h-4 text-[#b45309]" />;
      case 'Transit':
        return <Car className="w-4 h-4 text-blue-600" />;
      case 'Rest':
        return <Heart className="w-4 h-4 text-rose-500" />;
      default:
        return <Compass className="w-4 h-4 text-[#735a4a]" />;
    }
  };

  const totalCost = itinerary.budget?.total || (itinerary as any).estimatedTotalCost || 18500;
  const title = itinerary.tripTitle || (itinerary as any).title || `${itinerary.durationDays}-Day Sacred Pilgrimage`;
  const destNames = itinerary.destinationNames || (itinerary as any).destinations || ['Sacred Shrines'];

  return (
    <div className="py-6 max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
      
      {/* Top Breadcrumb & Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBackToWizard}
          className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#800000] hover:text-[#b45309] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Modify Inputs & Regenerate</span>
        </button>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleShare}
            className="p-2 rounded-xl border border-[#dcc1b1] bg-white text-xs font-medium text-[#5c3d2e] hover:bg-[#faebd7] transition-colors flex items-center gap-1"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{copied ? 'Link Copied' : 'Share'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="p-2 rounded-xl border border-[#dcc1b1] bg-white text-xs font-medium text-[#5c3d2e] hover:bg-[#faebd7] transition-colors flex items-center gap-1"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print / Save PDF</span>
          </button>

          <button
            onClick={() => onSaveTrip(itinerary)}
            className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              isSaved 
                ? 'bg-emerald-50 border-emerald-300 text-emerald-700' 
                : 'btn-saffron-primary'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-emerald-700' : ''}`} />
            <span>{isSaved ? 'Saved to My Trips' : 'Save Pilgrimage'}</span>
          </button>
        </div>
      </div>

      {/* Main Header Summary Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#2a170d] via-[#3a2012] to-[#1a0f09] text-white p-6 sm:p-8 border border-[#52331f] shadow-xl">
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#f39c12]/20 border border-[#f39c12]/40 text-amber-200 text-xs font-semibold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>AI Verified Pilgrimage Blueprint</span>
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-[#ebd7c8]">
              {itinerary.durationDays} Days / {Math.max(1, itinerary.durationDays - 1)} Nights
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-[#ebd7c8]">
              {itinerary.travelerType}
            </span>
            {itinerary.seniorFriendly && (
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Zero-Stairs Senior Focus
              </span>
            )}
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {title}
          </h1>

          <p className="text-xs sm:text-sm text-[#e0c8b6] max-w-3xl leading-relaxed">
            {itinerary.transitAdvice || `Sacred devotional circuit curated for ${destNames.join(' & ')} with authentic darshan schedules and satvik cuisine.`}
          </p>

          {/* Quick Stats Grid */}
          <div className="pt-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10">
              <span className="text-[11px] text-[#c7aa96] block">Est. Total Cost:</span>
              <span className="font-serif text-lg font-bold text-amber-300">
                ₹{totalCost.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10">
              <span className="text-[11px] text-[#c7aa96] block">Starting From:</span>
              <span className="font-medium text-white text-xs sm:text-sm">{itinerary.fromLocation}</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10">
              <span className="text-[11px] text-[#c7aa96] block">Sacred Cities:</span>
              <span className="font-medium text-white text-xs sm:text-sm line-clamp-1">{destNames.join(', ')}</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10">
              <span className="text-[11px] text-[#c7aa96] block">Pace Tier:</span>
              <span className="font-medium text-white text-xs sm:text-sm">{itinerary.budgetPace} Comfort</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI One-Click Prompt Modifier Bar */}
      <div className="bg-[#faf6ee] rounded-2xl p-4 border border-[#e8dacd] space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5 text-xs font-bold text-[#800000]">
            <Sparkles className="w-4 h-4 text-[#d97706]" />
            <span>Refine This Plan with AI:</span>
          </div>
          {modifying && (
            <span className="text-xs text-[#d35400] font-semibold flex items-center gap-1 animate-pulse">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Adjusting timeline...
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <button
            disabled={modifying}
            onClick={() => handleRefine('Add more wheelchair ramps and zero-step rest breaks for elderly devotees.')}
            className="px-3 py-1.5 rounded-xl bg-white border border-[#dcc1b1] hover:border-[#d97706] hover:bg-[#faebd7] text-[#5c3d2e] font-medium transition-colors"
          >
            ♿ Maximize Senior Accessibility
          </button>
          <button
            disabled={modifying}
            onClick={() => handleRefine('Optimize for a modest budget using Dharamshalas and free Nitya Annadanam.')}
            className="px-3 py-1.5 rounded-xl bg-white border border-[#dcc1b1] hover:border-[#d97706] hover:bg-[#faebd7] text-[#5c3d2e] font-medium transition-colors"
          >
            💰 Budget Optimization
          </button>
          <button
            disabled={modifying}
            onClick={() => handleRefine('Include ancient hidden temples and evening Vedic aartis.')}
            className="px-3 py-1.5 rounded-xl bg-white border border-[#dcc1b1] hover:border-[#d97706] hover:bg-[#faebd7] text-[#5c3d2e] font-medium transition-colors"
          >
            🛕 Add More Ancient Shrines
          </button>
          <button
            disabled={modifying}
            onClick={() => handleRefine('Group all nearby temples to minimize road travel time.')}
            className="px-3 py-1.5 rounded-xl bg-white border border-[#dcc1b1] hover:border-[#d97706] hover:bg-[#faebd7] text-[#5c3d2e] font-medium transition-colors"
          >
            ⏱️ Minimize Travel Time
          </button>
        </div>
      </div>

      {/* Expand / Collapse Toggle Bar */}
      <div className="flex items-center justify-between text-xs text-[#735a4a] px-1">
        <span className="font-semibold text-sm text-[#2d1502]">
          Day-by-Day Sacred Itinerary
        </span>
        <div className="flex items-center space-x-3">
          <button onClick={expandAll} className="hover:text-[#800000] font-medium">Expand All</button>
          <span>•</span>
          <button onClick={collapseAll} className="hover:text-[#800000] font-medium">Collapse All</button>
        </div>
      </div>

      {/* Days Timeline Accordions */}
      <div className="space-y-4">
        {itinerary.days.map((day) => {
          const isExpanded = expandedDays.includes(day.dayNumber);
          return (
            <div
              key={day.dayNumber}
              className="bg-white rounded-2xl border border-[#e8dacd] overflow-hidden shadow-2xs transition-all"
            >
              {/* Day Header Button */}
              <button
                type="button"
                onClick={() => toggleDay(day.dayNumber)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between bg-gradient-to-r from-white to-[#faf6ee] hover:bg-[#fbf4e8] transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="w-7 h-7 rounded-lg bg-[#800000] text-white font-bold text-xs flex items-center justify-center">
                      D{day.dayNumber}
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2d1502]">
                      Day {day.dayNumber}: {day.title || day.theme}
                    </h3>
                  </div>
                  <p className="text-xs text-[#735a4a] pl-9">
                    {day.activities.length} activities scheduled {day.dayTravelNotes ? `• ${day.dayTravelNotes}` : ''}
                  </p>
                </div>

                <div className="p-2 rounded-lg text-[#735a4a]">
                  {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </button>

              {/* Day Body */}
              {isExpanded && (
                <div className="p-5 sm:p-6 pt-2 border-t border-[#f2e7dc] space-y-6">
                  
                  {/* Activities List */}
                  <div className="space-y-4 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-[#ebdccf]">
                    {day.activities.map((act, actIdx) => {
                      const cost = act.estimatedCostInr || (act as any).costINR || 0;
                      const dur = act.duration || `${(act as any).durationMinutes || 60} mins`;
                      const seniorTip = act.seniorFriendlyTip || ((act as any).seniorAccessible ? 'Senior Accessible' : undefined);

                      return (
                        <div key={actIdx} className="relative flex items-start space-x-3.5 pl-1">
                          
                          {/* Timeline Node Icon */}
                          <div className="relative z-10 w-7 h-7 rounded-full bg-white border-2 border-[#d35400] flex items-center justify-center shrink-0 shadow-2xs">
                            {getActivityIcon(act.category)}
                          </div>

                          {/* Activity Card */}
                          <div className="flex-1 bg-[#faf6ee] rounded-xl p-4 border border-[#ebdccf] space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center space-x-2">
                                <span className="px-2 py-0.5 rounded bg-[#fef3c7] text-[#92400e] font-bold text-[11px]">
                                  {act.time}
                                </span>
                                <h4 className="font-serif text-base font-bold text-[#2d1502]">
                                  {act.title}
                                </h4>
                              </div>

                              <span className="text-[11px] font-medium text-[#735a4a] flex items-center gap-1">
                                <Clock className="w-3 h-3 text-[#d97706]" />
                                <span>{dur}</span>
                              </span>
                            </div>

                            <p className="text-xs text-[#5c3d2e] leading-relaxed">
                              {act.description}
                            </p>

                            {/* Extra metadata pills */}
                            <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] border-t border-[#ebdccf]/60">
                              <div className="flex items-center space-x-2">
                                {act.location && (
                                  <span className="text-[#735a4a] flex items-center gap-1">
                                    <MapPin className="w-3 h-3 text-[#d97706]" />
                                    <span>{act.location}</span>
                                  </span>
                                )}
                                {seniorTip && (
                                  <span className="text-emerald-700 font-semibold flex items-center gap-0.5">
                                    <Heart className="w-3 h-3 text-rose-500 fill-rose-500/20" />
                                    <span>{seniorTip}</span>
                                  </span>
                                )}
                              </div>

                              {cost > 0 && (
                                <span className="font-semibold text-[#800000]">
                                  Est. ₹{cost}
                                </span>
                              )}
                            </div>
                          </div>

                        </div>
                      );
                    })}
                  </div>

                </div>
              )}

            </div>
          );
        })}
      </div>

      {/* Devotee Guidelines, Luggage & Senior Tips */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
        
        {/* Packing & Dressing Guide */}
        <div className="bg-white rounded-2xl p-6 border border-[#e8dacd] space-y-3 shadow-2xs">
          <h3 className="font-serif text-lg font-bold text-[#2d1502] flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span>Packing & Devotional Checklist</span>
          </h3>
          <ul className="space-y-2 text-xs text-[#5c3d2e]">
            {itinerary.packingChecklist && itinerary.packingChecklist.length > 0 ? (
              itinerary.packingChecklist.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-emerald-700 font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))
            ) : (
              <>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-700 font-bold">✓</span>
                  <span>Traditional unstitched cotton clothes (Dhoti / Saree) for morning Garbhagriha abhishekam.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-700 font-bold">✓</span>
                  <span>Slip-on footwear or shoe bags, as shoes must be deposited at temple counters.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-700 font-bold">✓</span>
                  <span>Government Photo ID cards (Aadhaar / Passport) required for Sugam verification.</span>
                </li>
              </>
            )}
          </ul>
        </div>

        {/* Senior & Etiquette Tips */}
        <div className="bg-gradient-to-br from-[#faf3e8] to-[#f5ead7] rounded-2xl p-6 border border-[#e2cfbe] space-y-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-[#800000] mb-1">
              <Sparkles className="w-4 h-4 text-[#d97706]" />
              <span>Need Real-time Devotional Assistance?</span>
            </div>
            <h3 className="font-serif text-lg font-bold text-[#2d1502]">
              Consult Your 24/7 AI Spiritual Guide
            </h3>
            <p className="text-xs text-[#61493b] leading-relaxed mt-1">
              Ask about queue wait times, battery buggies, pure Satvik thalis, or priest bookings during your journey.
            </p>
          </div>

          <button
            onClick={() => onOpenAIChatWithPrompt(`I am reviewing my itinerary for ${title}. What are the most important things to keep in mind for morning darshan?`)}
            className="w-full btn-saffron-primary py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm"
          >
            <Sparkles className="w-4 h-4" />
            <span>Open Spiritual Q&A Assistant</span>
          </button>
        </div>

      </div>

    </div>
  );
};
