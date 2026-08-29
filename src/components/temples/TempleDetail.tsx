import React, { useState } from 'react';
import { Temple } from '../../types';
import { 
  ArrowLeft, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  Heart, 
  Sparkles, 
  Flame, 
  CheckCircle2, 
  AlertCircle, 
  ExternalLink,
  Lock,
  Shirt,
  Info,
  Calendar,
  Share2,
  Check
} from 'lucide-react';

interface TempleDetailProps {
  temple: Temple;
  onBack: () => void;
  onPlanTripForTemple: (destName: string) => void;
  onOpenAIChatWithPrompt: (prompt: string) => void;
}

export const TempleDetail: React.FC<TempleDetailProps> = ({
  temple,
  onBack,
  onPlanTripForTemple,
  onOpenAIChatWithPrompt
}) => {
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Top Breadcrumb Actions */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#800000] hover:text-[#b45309] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Shrines Directory</span>
        </button>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleShare}
            className="p-2 rounded-xl border border-[#dcc1b1] bg-white text-xs font-medium text-[#5c3d2e] hover:bg-[#faebd7] transition-colors flex items-center gap-1"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{copied ? 'Copied' : 'Share'}</span>
          </button>

          <button
            onClick={() => onPlanTripForTemple(temple.destinationName)}
            className="btn-saffron-primary px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Add to AI Pilgrimage Plan</span>
          </button>
        </div>
      </div>

      {/* Hero Card */}
      <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#e5d5c5]">
        <div className="relative aspect-21/9 min-h-[300px] sm:min-h-[360px] bg-[#2a170d]">
          <img
            src={temple.image}
            alt={temple.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#120a06] via-[#120a06]/55 to-black/20" />

          {/* Hero text */}
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 text-white space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-xs font-medium text-amber-200 border border-white/20 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-amber-300" />
                {temple.destinationName}, {temple.state}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#f39c12]/30 backdrop-blur-md text-xs font-medium text-amber-100 border border-amber-300/30">
                Main Deity: {temple.mainDeity}
              </span>
              {temple.isVerified && (
                <span className="px-3 py-1 rounded-full bg-emerald-600/40 backdrop-blur-md text-xs font-medium text-emerald-200 border border-emerald-300/30 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verified Timings
                </span>
              )}
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              {temple.name}
            </h1>

            <p className="text-xs sm:text-sm text-[#e5d0be] max-w-3xl leading-relaxed">
              {temple.summary}
            </p>
          </div>
        </div>
      </div>

      {/* Main Grid: Details & Guidance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Timings, Aartis, History, Dress Code */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Section 1: Aarti Schedule */}
          <div className="bg-white rounded-2xl p-6 border border-[#e8dacd] space-y-4 shadow-2xs">
            <div className="flex items-center space-x-2 text-[#800000]">
              <Flame className="w-5 h-5 text-[#d97706]" />
              <h2 className="font-serif text-xl font-bold text-[#2d1502]">
                Daily Aarti Schedule & Sacred Timings
              </h2>
            </div>
            
            <p className="text-xs text-[#735a4a]">
              General Temple Opening Hours: <strong>{temple.timings}</strong>
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {temple.aartiTimings.map((aarti, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#faf6ee] border border-[#ebdccf] space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-sm font-bold text-[#800000]">
                      {aarti.name}
                    </h3>
                    <span className="px-2 py-0.5 rounded bg-[#fef3c7] text-[#92400e] font-semibold text-[11px] flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#d97706]" />
                      <span>{aarti.time}</span>
                    </span>
                  </div>
                  {aarti.description && (
                    <p className="text-xs text-[#61493b] leading-relaxed">
                      {aarti.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Strict Dress Code Mandate */}
          <div className="bg-white rounded-2xl p-6 border border-[#e8dacd] space-y-4 shadow-2xs">
            <div className="flex items-center space-x-2 text-[#800000]">
              <Shirt className="w-5 h-5 text-[#d97706]" />
              <h2 className="font-serif text-xl font-bold text-[#2d1502]">
                Dress Code & Traditional Attire Guidelines
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* For Men */}
              <div className="p-4 rounded-xl bg-[#faf6ee] border border-[#ebdccf] space-y-1.5">
                <span className="text-xs font-bold text-[#800000] uppercase tracking-wider block">
                  For Men (Purush)
                </span>
                <p className="text-xs text-[#4a3528] leading-relaxed">
                  {temple.dressCode.men}
                </p>
              </div>

              {/* For Women */}
              <div className="p-4 rounded-xl bg-[#faf6ee] border border-[#ebdccf] space-y-1.5">
                <span className="text-xs font-bold text-[#800000] uppercase tracking-wider block">
                  For Women (Mahila)
                </span>
                <p className="text-xs text-[#4a3528] leading-relaxed">
                  {temple.dressCode.women}
                </p>
              </div>
            </div>

            {/* General Prohibitions */}
            <div className="p-3.5 rounded-xl bg-[#fff5f5] border border-[#fed7d7] text-xs text-[#9b2c2c] flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <strong>Strictly Prohibited:</strong> {temple.dressCode.general}
              </div>
            </div>
          </div>

          {/* Section 3: Senior Citizen Accessibility & Mobility */}
          <div className="bg-white rounded-2xl p-6 border border-[#e8dacd] space-y-4 shadow-2xs">
            <div className="flex items-center space-x-2 text-[#800000]">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500/20" />
              <h2 className="font-serif text-xl font-bold text-[#2d1502]">
                Senior Citizen & Differently-Abled Accessibility
              </h2>
            </div>

            <p className="text-xs text-[#61493b] leading-relaxed">
              {temple.accessibility.notes}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-[#faf6ee] border border-[#ebdccf] text-xs">
                <span className="text-[#8c7462] block text-[11px]">Wheelchairs:</span>
                <span className="font-semibold text-[#2d1502]">
                  {temple.accessibility.wheelchairAvailable ? '✓ Free at Gate' : 'Limited'}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#faf6ee] border border-[#ebdccf] text-xs">
                <span className="text-[#8c7462] block text-[11px]">Battery Golf Carts:</span>
                <span className="font-semibold text-[#2d1502]">
                  {temple.accessibility.batteryCars ? '✓ Available' : 'Not Required'}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#faf6ee] border border-[#ebdccf] text-xs">
                <span className="text-[#8c7462] block text-[11px]">Ramps & Elevators:</span>
                <span className="font-semibold text-[#2d1502]">
                  {temple.accessibility.rampAccess ? '✓ Dedicated Ramps' : 'Stairs present'}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#faf6ee] border border-[#ebdccf] text-xs">
                <span className="text-[#8c7462] block text-[11px]">Senior Queue:</span>
                <span className="font-semibold text-emerald-700">
                  {temple.accessibility.seniorCitizenQueue ? '✓ Dedicated Fast Line' : 'Common Line'}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#faf6ee] border border-[#ebdccf] text-xs sm:col-span-2">
                <span className="text-[#8c7462] block text-[11px]">Avg Walking Distance:</span>
                <span className="font-semibold text-[#2d1502]">
                  ~{temple.accessibility.walkingDistanceMeters} meters from drop-off point
                </span>
              </div>
            </div>
          </div>

          {/* Section 4: History & Divine Significance */}
          <div className="bg-white rounded-2xl p-6 border border-[#e8dacd] space-y-3 shadow-2xs">
            <h2 className="font-serif text-xl font-bold text-[#2d1502]">
              History, Architecture & Spiritual Lore
            </h2>
            <p className="text-xs sm:text-sm text-[#5c3d2e] leading-relaxed">
              {temple.historyAndSignificance}
            </p>
          </div>

        </div>

        {/* Right Column: VIP Passes, AI Tips, Rules */}
        <div className="space-y-6">
          
          {/* VIP Pass & Entry Fee Card */}
          <div className="bg-white rounded-2xl p-6 border border-[#e8dacd] space-y-4 shadow-2xs">
            <h3 className="font-serif text-lg font-bold text-[#2d1502] pb-2 border-b border-[#f2e7dc]">
              Darshan Pass & Entry Rules
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-[#8c7462] block">General Darshan Fee:</span>
                <span className="font-bold text-[#2d1502] text-sm">{temple.entryFee}</span>
              </div>

              <div>
                <span className="text-[#8c7462] block">VIP / Sugam Darshan Pass:</span>
                <span className="font-medium text-[#5c3d2e] leading-relaxed block mt-0.5">{temple.vipDarshanInfo}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onPlanTripForTemple(temple.destinationName)}
                className="w-full btn-saffron-primary py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Sparkles className="w-4 h-4" />
                <span>Add to My Pilgrimage Plan</span>
              </button>
            </div>
          </div>

          {/* AI Insider Devotee Tips */}
          <div className="bg-gradient-to-br from-[#faf3e8] to-[#f5ead7] rounded-2xl p-5 border border-[#e2cfbe] space-y-3">
            <div className="flex items-center space-x-2 text-xs font-bold text-[#800000]">
              <Sparkles className="w-4 h-4 text-[#d97706]" />
              <span>YatraAI Insider Devotee Tip</span>
            </div>
            <p className="text-xs text-[#523827] leading-relaxed">
              "{temple.aiTips}"
            </p>
          </div>

          {/* Rules & Electronic Lockers */}
          <div className="bg-white rounded-2xl p-6 border border-[#e8dacd] space-y-3 shadow-2xs">
            <h3 className="font-serif text-base font-bold text-[#2d1502] flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#d97706]" />
              <span>Locker & Queue Etiquette</span>
            </h3>

            <div className="space-y-2 text-xs text-[#61493b]">
              {temple.rulesAndEtiquette.map((rule, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-[#800000] font-bold">•</span>
                  <span>{rule}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Ask AI Assistant Widget */}
          <div className="bg-white rounded-2xl p-5 border border-[#e8dacd] space-y-3 text-center">
            <h4 className="font-serif text-sm font-bold text-[#2d1502]">
              Have questions about {temple.name}?
            </h4>
            <p className="text-xs text-[#735a4a]">
              Ask about queue wait times, prasadalaya tokens, or nearby dharamshalas.
            </p>
            <button
              onClick={() => onOpenAIChatWithPrompt(`Tell me how to get the smoothest darshan at ${temple.name} and what are the best morning slots?`)}
              className="w-full py-2 px-3 rounded-xl border border-[#dcc1b1] bg-[#faf6ee] hover:bg-[#faebd7] text-xs font-semibold text-[#800000] transition-colors"
            >
              Ask AI Assistant
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
