import React from 'react';
import { Star, Quote, Heart, MapPin, CheckCircle2 } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const reviews = [
    {
      name: 'Raghavan & Gayatri Sundaram',
      location: 'Bengaluru',
      yatra: '4-Day Kashi & Ayodhya Yatra',
      quote: 'Taking my 78-year-old mother to Kashi used to worry us due to the crowd and stairs. YatraAI mapped the exact Gate 4 Sugam Darshan with wheelchair access and pre-booked an eco-boat for the Ganga Aarti. The entire trip was deeply divine and stress-free.',
      rating: 5,
      date: 'Visited March 2025'
    },
    {
      name: 'Harpreet Singh & Family',
      location: 'Chandigarh',
      yatra: 'Weekend Amritsar & Durgiana Pilgrimage',
      quote: 'The AI itinerary balanced the early morning Palki Sahib darshan perfectly with Langar Seva timings. The tips on parking and head coverings made everything smooth for our kids and elders.',
      rating: 5,
      date: 'Visited February 2025'
    },
    {
      name: 'Sunita Sharma',
      location: 'Jaipur',
      yatra: 'Ujjain Mahakal & Omkareshwar Circuit',
      quote: 'I got the exact dress code requirement for Bhasma Aarti (pure unstitched saree for Garbhagriha) which saved us from being turned away at 4:00 AM. Invaluable spiritual travel assistant!',
      rating: 5,
      date: 'Visited January 2025'
    }
  ];

  return (
    <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
        <span className="text-xs font-bold text-[#7C2D12] uppercase tracking-widest">
          Pilgrim Experiences
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2D241E]">
          Stories of Sacred Yatras
        </h2>
        <p className="text-sm text-[#5D544D]">
          Read how families and seekers experienced divine peace through thoughtful planning.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((rev, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl p-6 border border-[#E8E2D9] shadow-2xs flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              {/* Stars */}
              <div className="flex items-center space-x-1 text-[#D97706]">
                {[...Array(rev.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D97706]" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-xs sm:text-sm text-[#2D241E] italic leading-relaxed">
                "{rev.quote}"
              </p>
            </div>

            <div className="pt-4 border-t border-[#E8E2D9] flex items-center justify-between">
              <div>
                <p className="font-serif text-sm font-bold text-[#2D241E] flex items-center gap-1.5">
                  <span>{rev.name}</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                </p>
                <p className="text-[11px] text-[#9A8F85] flex items-center gap-1 font-medium">
                  <MapPin className="w-3 h-3 text-[#D97706]" />
                  <span>{rev.location} • {rev.yatra}</span>
                </p>
              </div>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
};
