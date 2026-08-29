import React from 'react';
import { Flame, Sparkles, Heart, Compass, ShieldCheck, PhoneCall, Mail, ExternalLink, MapPin } from 'lucide-react';

interface FooterProps {
  onSelectDestination: (slug: string) => void;
  onOpenPlanner: () => void;
  onOpenAIChat: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectDestination,
  onOpenPlanner,
  onOpenAIChat
}) => {
  return (
    <footer className="w-full bg-[#201813] text-[#F7EEE4] border-t border-[#36281F] pt-16 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#36281F]">
          
          {/* Col 1 & 2: Platform Vision */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-[#D97706] flex items-center justify-center shadow-lg">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                Yatra<span className="text-[#D97706]">AI</span>
              </span>
            </div>
            <p className="text-sm text-[#C8B3A0] leading-relaxed max-w-md">
              India's first AI-powered spiritual tourism & pilgrimage assistant. Dedicated to empowering pilgrims, seekers, and families to discover sacred heritage, plan seamless yatras, and travel with peace of mind.
            </p>
            <div className="pt-2 flex flex-wrap gap-2 text-xs text-[#DEBFA6]">
              <span className="px-2.5 py-1 rounded bg-[#2B1B11] border border-[#4A3424] flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> 100% Verified Temple Timings
              </span>
              <span className="px-2.5 py-1 rounded bg-[#2B1B11] border border-[#4A3424] flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 text-[#FFC266]" /> Senior Citizen Specialized
              </span>
            </div>
          </div>

          {/* Col 3: Popular Sacred Circuits */}
          <div className="space-y-3">
            <h3 className="font-serif text-base font-semibold text-[#FFD6AD] tracking-wide">
              Sacred Circuits
            </h3>
            <ul className="space-y-2 text-sm text-[#C8B3A0]">
              <li>
                <button onClick={() => onSelectDestination('varanasi')} className="hover:text-[#FFC266] transition-colors">
                  Kashi Vishwanath & Ghats
                </button>
              </li>
              <li>
                <button onClick={() => onSelectDestination('ayodhya')} className="hover:text-[#FFC266] transition-colors">
                  Ayodhya Ram Janmabhoomi
                </button>
              </li>
              <li>
                <button onClick={() => onSelectDestination('ujjain')} className="hover:text-[#FFC266] transition-colors">
                  Ujjain Mahakal Jyotirlinga
                </button>
              </li>
              <li>
                <button onClick={() => onSelectDestination('tirupati')} className="hover:text-[#FFC266] transition-colors">
                  Tirumala Balaji Darshan
                </button>
              </li>
              <li>
                <button onClick={() => onSelectDestination('amritsar')} className="hover:text-[#FFC266] transition-colors">
                  Golden Temple & Langar Seva
                </button>
              </li>
              <li>
                <button onClick={() => onSelectDestination('bodh-gaya')} className="hover:text-[#FFC266] transition-colors">
                  Bodh Gaya Meditation
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: AI Planning & Tools */}
          <div className="space-y-3">
            <h3 className="font-serif text-base font-semibold text-[#FFD6AD] tracking-wide">
              AI Tools & Guides
            </h3>
            <ul className="space-y-2 text-sm text-[#C8B3A0]">
              <li>
                <button onClick={onOpenPlanner} className="hover:text-[#FFC266] transition-colors flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#FFC266]" />
                  <span>AI Pilgrimage Planner</span>
                </button>
              </li>
              <li>
                <button onClick={onOpenAIChat} className="hover:text-[#FFC266] transition-colors flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#FFC266]" />
                  <span>Spiritual Q&A Assistant</span>
                </button>
              </li>
              <li>
                <span className="text-[#9A8F85]">Senior Citizen Accessibility Guide</span>
              </li>
              <li>
                <span className="text-[#9A8F85]">Temple Dress Codes & Lockers</span>
              </li>
              <li>
                <span className="text-[#9A8F85]">Dharamshala & Yatri Niwas Booking</span>
              </li>
              <li>
                <span className="text-[#9A8F85]">Pooja & Aarti Timings Directory</span>
              </li>
            </ul>
          </div>

          {/* Col 5: Devotee Support & Etiquette */}
          <div className="space-y-3">
            <h3 className="font-serif text-base font-semibold text-[#FFD6AD] tracking-wide">
              Devotee Support
            </h3>
            <p className="text-xs text-[#B59E8B] leading-relaxed">
              We provide verified cultural, logistical, and spiritual guidance for pilgrims of all ages and backgrounds.
            </p>
            <div className="space-y-2 pt-1 text-xs text-[#DEBFA6]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Multi-Faith Respect & Secular Guidance</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#FFC266] shrink-0" />
                <span>Coverage Across 100+ Sacred Shrines</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Credits & Disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-[#9A8F85] gap-4">
          <p>© {new Date().getFullYear()} YatraAI Platform. Crafted with devotion for spiritual travelers across India.</p>
          <div className="flex items-center space-x-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Temple Trust Direct Portals</span>
            <span className="text-[#FFC266] font-medium">Powered by Gemini AI</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
