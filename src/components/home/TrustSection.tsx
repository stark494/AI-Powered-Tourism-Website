import React from 'react';
import { ShieldCheck, Heart, Sparkles, MapPin, CheckCircle2, Clock, Landmark } from 'lucide-react';

export const TrustSection: React.FC = () => {
  const pillars = [
    {
      icon: ShieldCheck,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
      title: '100% Verified Temple Info',
      description: 'Official darshan timings, online booking portals (TTD, Kashi Vishwanath, Mahakaleshwar), dress codes, and phone locker regulations updated weekly.'
    },
    {
      icon: Heart,
      color: 'text-rose-600 bg-rose-50 border-rose-200',
      title: 'Senior Citizen First',
      description: 'Zero-step access routes, golf buggies, wheelchair availability, elevators, Sugam Darshan queues, and relaxed itineraries designed for parents and elders.'
    },
    {
      icon: Landmark,
      color: 'text-amber-600 bg-amber-50 border-amber-200',
      title: 'Transparent Budgeting',
      description: 'Clear estimates for official temple accommodation (Yatri Niwas / Dharamshalas), train routes (Vande Bharat), local transit, and free Nitya Annadanam.'
    },
    {
      icon: Sparkles,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-200',
      title: 'Culturally Reverent AI',
      description: 'Gemini-powered spiritual companion that understands sacred rituals, auspicious muhurats, holy river snan etiquette, and satvik diet preferences.'
    }
  ];

  return (
    <section className="py-16 bg-[#F5EFE6] border-y border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-bold text-[#7C2D12] uppercase tracking-widest">
            Why Devotees & Families Trust YatraAI
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2D241E] tracking-tight">
            Designed for Sacred Peace of Mind
          </h2>
          <p className="text-sm text-[#5D544D]">
            A spiritual journey shouldn't be stressful. We combine ancient reverence with modern precision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-[#E8E2D9] shadow-xs space-y-3 hover:border-[#D97706] transition-colors"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${pillar.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#2D241E]">
                  {pillar.title}
                </h3>
                <p className="text-xs text-[#5D544D] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
