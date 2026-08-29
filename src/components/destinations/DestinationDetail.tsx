import React, { useState } from 'react';
import { Destination, Temple } from '../../types';
import { TEMPLES } from '../../data/templesData';
import { 
  MapPin, 
  Calendar, 
  Heart, 
  Sparkles, 
  ArrowLeft, 
  Compass, 
  Plane, 
  Train, 
  Car, 
  ShieldCheck, 
  Utensils, 
  Hotel, 
  Clock, 
  Share2, 
  Check, 
  Info,
  Flame,
  ChevronRight,
  ExternalLink
} from 'lucide-react';

interface DestinationDetailProps {
  destination: Destination;
  onBack: () => void;
  onSelectTemple: (templeSlug: string) => void;
  onPlanTripForDestination: (destName: string) => void;
  onOpenAIChatWithPrompt: (prompt: string) => void;
  isFavorite: boolean;
  onToggleFavorite: (slug: string) => void;
}

export const DestinationDetail: React.FC<DestinationDetailProps> = ({
  destination,
  onBack,
  onSelectTemple,
  onPlanTripForDestination,
  onOpenAIChatWithPrompt,
  isFavorite,
  onToggleFavorite
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'temples' | 'itinerary' | 'travel' | 'stay' | 'rules'>('overview');
  const [copied, setCopied] = useState(false);

  // Find temples associated with this destination
  const destinationTemples = TEMPLES.filter(t => t.destinationId === destination.id || t.destinationName.toLowerCase().includes(destination.name.toLowerCase()));

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const tabs = [
    { id: 'overview', label: 'Overview & Significance' },
    { id: 'temples', label: `Temples & Ghats (${destinationTemples.length || destination.ghatsOrSpots.length})` },
    { id: 'itinerary', label: 'AI Suggested Itinerary' },
    { id: 'travel', label: 'How to Reach' },
    { id: 'stay', label: 'Satvik Food & Stays' },
    { id: 'rules', label: 'Etiquette & Senior Safety' }
  ];

  return (
    <div className="py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Top Breadcrumbs & Nav Action */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#800000] hover:text-[#b45309] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Destinations</span>
        </button>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleShare}
            className="p-2 rounded-xl border border-[#dcc1b1] bg-white text-xs font-medium text-[#5c3d2e] hover:bg-[#faebd7] transition-colors flex items-center gap-1"
            title="Share destination"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{copied ? 'Link Copied' : 'Share'}</span>
          </button>

          <button
            onClick={() => onToggleFavorite(destination.slug)}
            className={`p-2 rounded-xl border transition-colors flex items-center gap-1 text-xs font-medium ${
              isFavorite 
                ? 'bg-rose-50 border-rose-200 text-rose-600' 
                : 'bg-white border-[#dcc1b1] text-[#5c3d2e] hover:bg-[#faebd7]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-rose-600 text-rose-600' : ''}`} />
            <span className="hidden sm:inline">{isFavorite ? 'Saved' : 'Save'}</span>
          </button>

          <button
            onClick={() => onPlanTripForDestination(destination.name)}
            className="btn-saffron-primary px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Plan Itinerary with AI</span>
          </button>
        </div>
      </div>

      {/* Hero Banner Card */}
      <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#e5d5c5]">
        <div className="relative aspect-21/9 min-h-[300px] sm:min-h-[380px] bg-[#2a170d]">
          <img
            src={destination.heroImage}
            alt={destination.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#120a06] via-[#120a06]/50 to-black/20" />

          {/* Hero Content Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 text-white space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-xs font-medium text-amber-200 border border-white/20 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-amber-300" />
                {destination.state}, {destination.country}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#f39c12]/30 backdrop-blur-md text-xs font-medium text-amber-100 border border-amber-300/30">
                {destination.traditions.join(' • ')}
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/30 backdrop-blur-md text-xs font-medium text-emerald-200 border border-emerald-300/30">
                Senior Score: {destination.seniorFriendlyScore}/5
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              {destination.name}
            </h1>

            <p className="text-sm sm:text-base text-[#e5d0be] max-w-3xl leading-relaxed">
              {destination.tagline}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Tab Bar */}
      <div className="border-b border-[#e5d5c5] flex space-x-2 overflow-x-auto pb-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all border-b-2 ${
              activeTab === tab.id
                ? 'border-[#800000] text-[#800000] bg-white shadow-2xs'
                : 'border-transparent text-[#735a4a] hover:text-[#2d1502] hover:bg-[#fcf7ee]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left 2 Cols: History & Narrative */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Spiritual Significance Box */}
            <div className="bg-gradient-to-r from-[#fef3c7]/60 to-[#fdedc7]/40 rounded-2xl p-6 border border-[#fde68a] space-y-2">
              <h3 className="font-serif text-lg font-bold text-[#800000] flex items-center gap-2">
                <Flame className="w-5 h-5 text-[#d97706]" />
                <span>Spiritual Significance</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#4a3528] leading-relaxed">
                {destination.religiousSignificance}
              </p>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl p-6 border border-[#e8dacd] space-y-4">
              <h3 className="font-serif text-xl font-bold text-[#2d1502]">
                About Sacred {destination.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#5c3d2e] leading-relaxed">
                {destination.description}
              </p>

              {/* Photo Gallery Grid */}
              {destination.galleryImages && destination.galleryImages.length > 0 && (
                <div className="pt-4 space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#735a4a]">
                    Sacred Glimpses
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {destination.galleryImages.map((imgUrl, i) => (
                      <div key={i} className="aspect-4/3 rounded-xl overflow-hidden bg-[#faf6ee] border border-[#e5d5c5]">
                        <img
                          src={imgUrl}
                          alt={`${destination.name} visual ${i + 1}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Ghats and Sacred Spots */}
            {destination.ghatsOrSpots && destination.ghatsOrSpots.length > 0 && (
              <div className="bg-white rounded-2xl p-6 border border-[#e8dacd] space-y-3">
                <h3 className="font-serif text-lg font-bold text-[#2d1502]">
                  Key Holy Ghats & Spots in {destination.name}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {destination.ghatsOrSpots.map((spot, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-[#faf6ee] border border-[#ebdccf] flex items-center space-x-2 text-xs font-medium text-[#4a3528]"
                    >
                      <MapPin className="w-4 h-4 text-[#d97706] shrink-0" />
                      <span>{spot}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Right Column: Quick Travel Snapshot & AI Helper */}
          <div className="space-y-6">
            
            {/* Snapshot Box */}
            <div className="bg-white rounded-2xl p-6 border border-[#e8dacd] space-y-4 shadow-2xs">
              <h3 className="font-serif text-lg font-bold text-[#2d1502] pb-3 border-b border-[#f2e7dc]">
                Yatra Quick Facts
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-[#8c7462] block">Ideal Duration:</span>
                  <span className="font-bold text-[#2d1502] text-sm">{destination.idealDurationDays} Days / {destination.idealDurationDays - 1} Nights</span>
                </div>

                <div>
                  <span className="text-[#8c7462] block">Best Season to Visit:</span>
                  <span className="font-medium text-[#2d1502]">{destination.bestTimeToVisit}</span>
                </div>

                <div>
                  <span className="text-[#8c7462] block">Climate & Weather:</span>
                  <span className="text-[#5c3d2e]">{destination.climate}</span>
                </div>

                <div>
                  <span className="text-[#8c7462] block">Senior Accessibility:</span>
                  <span className="font-semibold text-emerald-700 flex items-center gap-1 mt-0.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{destination.seniorFriendlyScore} / 5 (Wheelchairs & Golf Buggies Available)</span>
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onPlanTripForDestination(destination.name)}
                  className="w-full btn-saffron-primary py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Build {destination.name} Plan</span>
                </button>
              </div>
            </div>

            {/* Quick AI Prompts Card */}
            <div className="bg-gradient-to-br from-[#faf3e8] to-[#f5ead7] rounded-2xl p-5 border border-[#e2cfbe] space-y-3">
              <div className="flex items-center space-x-2 text-xs font-bold text-[#800000]">
                <Sparkles className="w-4 h-4 text-[#d97706]" />
                <span>Ask AI About {destination.name}</span>
              </div>
              <p className="text-xs text-[#6b5242]">
                Instant answers to darshan timings, battery carts, dress codes, and satvik restaurants.
              </p>
              <div className="space-y-1.5">
                {[
                  `What are the best Aarti timings in ${destination.name}?`,
                  `How to arrange a senior-friendly yatra to ${destination.name}?`,
                  `Best pure Satvik food and prasadam spots in ${destination.name}`
                ].map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => onOpenAIChatWithPrompt(q)}
                    className="w-full text-left p-2 rounded-lg bg-white/80 hover:bg-white text-[11px] text-[#4a3528] font-medium border border-[#ebdccf] transition-colors flex items-center justify-between"
                  >
                    <span className="line-clamp-1">{q}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#9c8272] shrink-0" />
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* Tab 2: Temples & Shrines */}
      {activeTab === 'temples' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#2d1502]">
                Featured Sacred Shrines in {destination.name}
              </h3>
              <p className="text-xs text-[#735a4a]">
                Explore deity information, verified Aarti timings, VIP darshan rules, and dress codes.
              </p>
            </div>
          </div>

          {destinationTemples.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {destinationTemples.map((temple) => (
                <div
                  key={temple.id}
                  className="bg-white rounded-2xl overflow-hidden border border-[#e8dacd] shadow-2xs hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div className="relative aspect-16/9 bg-[#f4ece1]">
                    <img
                      src={temple.image}
                      alt={temple.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 card-gradient-overlay" />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md text-[11px] font-medium text-amber-200 border border-white/20">
                        {temple.mainDeity}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <h4 className="font-serif text-xl font-bold leading-tight">
                        {temple.name}
                      </h4>
                    </div>
                  </div>

                  <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#5c3d2e] line-clamp-2">
                        {temple.summary}
                      </p>

                      <div className="mt-3 pt-3 border-t border-[#f2e7dc] space-y-1.5 text-xs text-[#735a4a]">
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#d97706]" />
                            <span>{temple.timings.split('(')[0]}</span>
                          </span>
                          <span className="text-emerald-700 font-semibold text-[11px]">
                            {temple.entryFee.includes('Free') ? 'Free Darshan' : temple.entryFee}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#8c7462]">
                          <strong>Senior Access:</strong> {temple.accessibility.wheelchairAvailable ? '✓ Wheelchair & Golf Carts' : 'Standard walking required'}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 flex items-center gap-2">
                      <button
                        onClick={() => onSelectTemple(temple.slug)}
                        className="flex-1 py-2 px-3 rounded-xl border border-[#dcc1b1] bg-[#faf6ee] hover:bg-[#faebd7] text-xs font-semibold text-[#800000] text-center transition-colors"
                      >
                        Timings, Dress Code & Aarti
                      </button>
                      <button
                        onClick={() => onPlanTripForDestination(temple.destinationName)}
                        className="py-2 px-3.5 rounded-xl btn-saffron-primary text-xs font-semibold flex items-center justify-center gap-1 shadow-xs"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Plan Trip</span>
                      </button>
                    </div>

                  </div>

                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-8 border border-[#e8dacd] space-y-4">
              <h4 className="font-serif text-lg font-bold text-[#2d1502]">
                Key Sacred Spots & Ghats
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {destination.ghatsOrSpots.map((spot, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-[#faf6ee] border border-[#ebdccf] text-xs font-medium text-[#4a3528] flex items-center gap-2">
                    <Flame className="w-4 h-4 text-[#d97706] shrink-0" />
                    <span>{spot}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: AI Suggested Itinerary */}
      {activeTab === 'itinerary' && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#e8dacd] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#f2e7dc]">
            <div>
              <span className="text-xs font-semibold text-[#d97706] uppercase tracking-wider">
                Sample AI Blueprint
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#2d1502]">
                {destination.idealDurationDays}-Day Complete {destination.name} Pilgrimage
              </h3>
              <p className="text-xs text-[#735a4a]">
                Optimized for peaceful morning darshans, evening aartis, and zero-fatigue pacing.
              </p>
            </div>

            <button
              onClick={() => onPlanTripForDestination(destination.name)}
              className="btn-saffron-primary px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Sparkles className="w-4 h-4" />
              <span>Customize for Your Family with AI</span>
            </button>
          </div>

          {/* Sample timeline breakdown */}
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-[#faf6ee] border border-[#ebdccf] space-y-2">
              <h4 className="font-serif text-base font-bold text-[#800000]">
                Day 1: Arrival, Sacred Orientation & Twilight Maha Aarti
              </h4>
              <ul className="list-disc list-inside text-xs text-[#5c3d2e] space-y-1">
                <li>Arrival and check-in to accommodation near the pilgrim zone.</li>
                <li>Afternoon orientation visit to local heritage ghats or ashrams.</li>
                <li>06:45 PM: Attend the sacred riverfront or sanctum evening Aarti ceremony.</li>
                <li>Dinner: Savor authentic regional Satvik Thali.</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-[#faf6ee] border border-[#ebdccf] space-y-2">
              <h4 className="font-serif text-base font-bold text-[#800000]">
                Day 2: Early Morning Sanctum Darshan & Holy Rituals
              </h4>
              <ul className="list-disc list-inside text-xs text-[#5c3d2e] space-y-1">
                <li>06:00 AM: Sugam Darshan / Special Entry queue for minimum wait times.</li>
                <li>Offer Jalabhishek / Pushpanjali with verified Vedic pandits.</li>
                <li>12:30 PM: Temple Nitya Annadanam / Mahaprasad lunch.</li>
                <li>Afternoon: Visit nearby historical shrines or meditation caves.</li>
              </ul>
            </div>

            {destination.idealDurationDays >= 3 && (
              <div className="p-4 rounded-xl bg-[#faf6ee] border border-[#ebdccf] space-y-2">
                <h4 className="font-serif text-base font-bold text-[#800000]">
                  Day 3: Final Blessings, Prasadam Collection & Departure
                </h4>
                <ul className="list-disc list-inside text-xs text-[#5c3d2e] space-y-1">
                  <li>Dawn parikrama around the sacred boundary.</li>
                  <li>Purchase packaged divine temple Prasadam (Laddoos, Peda, Vibhuti) for family.</li>
                  <li>Transfer to airport or railway station for return journey.</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 4: How to Reach */}
      {activeTab === 'travel' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-[#e8dacd] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 flex items-center justify-center">
              <Plane className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-lg font-bold text-[#2d1502]">By Air</h4>
            <p className="text-xs text-[#5c3d2e] leading-relaxed">
              {destination.howToReach.air}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#e8dacd] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center">
              <Train className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-lg font-bold text-[#2d1502]">By Train</h4>
            <p className="text-xs text-[#5c3d2e] leading-relaxed">
              {destination.howToReach.train}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#e8dacd] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center">
              <Car className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-lg font-bold text-[#2d1502]">By Road</h4>
            <p className="text-xs text-[#5c3d2e] leading-relaxed">
              {destination.howToReach.road}
            </p>
          </div>

          {/* Local Transportation */}
          <div className="md:col-span-3 bg-[#faf6ee] rounded-2xl p-6 border border-[#ebdccf] space-y-3">
            <h4 className="font-serif text-base font-bold text-[#800000] flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#d97706]" />
              <span>Local Transportation & Pilgrim Access</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {destination.localTransportation.map((item, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-white border border-[#e5d5c5] text-xs font-medium text-[#4a3528]">
                  • {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Satvik Food & Stay */}
      {activeTab === 'stay' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Satvik Cuisine */}
          <div className="bg-white rounded-2xl p-6 border border-[#e8dacd] space-y-4">
            <div className="flex items-center space-x-2 text-[#800000]">
              <Utensils className="w-5 h-5 text-[#d97706]" />
              <h3 className="font-serif text-xl font-bold text-[#2d1502]">
                Must-Try Satvik Delicacies
              </h3>
            </div>
            <p className="text-xs text-[#735a4a]">
              Cooked according to strict Vaishnav / Vedic principles (no onion, no garlic, pure desi ghee).
            </p>

            <div className="space-y-2.5">
              {destination.mustTrySatvikFood.map((food, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[#faf6ee] border border-[#ebdccf] text-xs font-medium text-[#4a3528] flex items-center gap-2"
                >
                  <span className="w-5 h-5 rounded-full bg-[#fef3c7] text-[#92400e] font-bold text-[10px] flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span>{food}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Stay Types */}
          <div className="bg-white rounded-2xl p-6 border border-[#e8dacd] space-y-4">
            <div className="flex items-center space-x-2 text-[#800000]">
              <Hotel className="w-5 h-5 text-[#d97706]" />
              <h3 className="font-serif text-xl font-bold text-[#2d1502]">
                Recommended Stay Options
              </h3>
            </div>
            <p className="text-xs text-[#735a4a]">
              From official temple trust guest houses to serene riverfront ashrams and modern hotels.
            </p>

            <div className="space-y-2.5">
              {destination.recommendedStayTypes.map((stay, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[#faf6ee] border border-[#ebdccf] text-xs font-medium text-[#4a3528] flex items-center gap-2"
                >
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{stay}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 text-xs text-[#8c7462]">
              💡 <em>Tip: For senior citizens, book hotels with lift access and pre-arranged battery cart pickup points.</em>
            </div>
          </div>

        </div>
      )}

      {/* Tab 6: Rules, Etiquette & Senior Safety */}
      {activeTab === 'rules' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Cultural Etiquette */}
          <div className="bg-white rounded-2xl p-6 border border-[#e8dacd] space-y-4">
            <h3 className="font-serif text-xl font-bold text-[#2d1502] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>Sacred Etiquette & Dress Rules</span>
            </h3>

            <div className="space-y-2.5">
              {destination.culturalEtiquette.map((rule, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[#faf6ee] border border-[#ebdccf] text-xs text-[#4a3528] flex items-start gap-2.5"
                >
                  <span className="text-[#800000] font-bold text-xs mt-0.5">•</span>
                  <span>{rule}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Safety & Senior Citizen Guidance */}
          <div className="bg-white rounded-2xl p-6 border border-[#e8dacd] space-y-4">
            <h3 className="font-serif text-xl font-bold text-[#2d1502] flex items-center gap-2">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500/20" />
              <span>Safety & Senior Citizen Guidance</span>
            </h3>

            <div className="space-y-2.5">
              {destination.safetyTips.map((tip, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[#faf6ee] border border-[#ebdccf] text-xs text-[#4a3528] flex items-start gap-2.5"
                >
                  <span className="text-emerald-700 font-bold text-xs mt-0.5">✓</span>
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
