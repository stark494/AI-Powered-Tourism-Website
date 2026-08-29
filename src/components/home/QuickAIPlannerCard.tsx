import React, { useState } from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Heart, Clock, Compass } from 'lucide-react';

interface QuickAIPlannerCardProps {
  onCustomPromptPlan: (promptText: string) => void;
}

export const QuickAIPlannerCard: React.FC<QuickAIPlannerCardProps> = ({
  onCustomPromptPlan
}) => {
  const [promptText, setPromptText] = useState(
    'Plan a 3-day pilgrimage to Varanasi for my senior parents with minimum stairs, evening Ganga Aarti boat ride, and Satvik food.'
  );

  const samplePrompts = [
    '3-Day Kashi & Sarnath with elderly parents (Zero stairs, battery buggies)',
    'Weekend Tirupati Balaji Special Entry Darshan & Accommodation guide',
    'Ayodhya Ram Mandir & Hanuman Garhi complete family yatra plan',
    'Golden Temple Amritsar 2 days with Langar Seva and evening Palki ceremony'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (promptText.trim()) {
      onCustomPromptPlan(promptText);
    }
  };

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#2D241E] via-[#3A2F27] to-[#1E1713] text-white p-6 sm:p-10 shadow-2xl border border-[#524439]">
        
        {/* Glow accents */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D97706]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#7C2D12]/30 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-6 text-center">
          
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#D97706]/20 border border-[#D97706]/40 text-[#FFD6AD] text-[10px] uppercase tracking-widest font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#FFC266] animate-spin" />
            <span>AI Natural Language Pilgrimage Architect</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
            Describe Your Ideal Pilgrimage in Natural Words
          </h2>

          <p className="text-sm sm:text-base text-[#E8E2D9] max-w-2xl mx-auto leading-relaxed">
            Tell our AI who is traveling, how many days you have, physical requirements, or special rituals. We’ll generate verified Aarti slots, booking portals, and a personalized timeline in seconds.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-3">
            <div className="relative">
              <textarea
                id="quick-ai-prompt-input"
                rows={3}
                value={promptText}
                onChange={(e) => setPromptText(e.target.value)}
                placeholder="e.g. Plan a 4-day pilgrimage for my parents to Ujjain and Omkareshwar with Bhasma Aarti and comfortable AC hotels..."
                className="w-full px-4 py-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-white/50 text-sm sm:text-base focus:ring-2 focus:ring-[#D97706] focus:outline-hidden resize-none shadow-inner"
              />
              
              <button
                id="quick-ai-prompt-submit"
                type="submit"
                className="mt-3 sm:mt-0 sm:absolute sm:bottom-3 sm:right-3 w-full sm:w-auto btn-saffron-primary px-5 py-2.5 rounded-lg font-bold text-xs uppercase tracking-widest flex items-center justify-center space-x-2 shadow-lg"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>Build Pilgrimage Plan</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </div>

            {/* Quick Inspiration chips */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs">
              <span className="text-[#9A8F85] text-[11px] uppercase tracking-wider font-semibold">Try clicking:</span>
              {samplePrompts.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setPromptText(p)}
                  className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-[#E8E2D9] text-[11px] transition-colors"
                >
                  {p}
                </button>
              ))}
            </div>
          </form>

        </div>

      </div>
    </section>
  );
};
