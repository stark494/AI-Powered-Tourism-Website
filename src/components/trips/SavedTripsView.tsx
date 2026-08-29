import React from 'react';
import { PilgrimageItinerary } from '../../types';
import { 
  Heart, 
  MapPin, 
  Calendar, 
  Sparkles, 
  Trash2, 
  ArrowRight, 
  Clock, 
  Printer, 
  Share2,
  Compass
} from 'lucide-react';

interface SavedTripsViewProps {
  savedTrips: PilgrimageItinerary[];
  onSelectTrip: (itinerary: PilgrimageItinerary) => void;
  onDeleteTrip: (tripId: string) => void;
  onStartNewPlan: () => void;
}

export const SavedTripsView: React.FC<SavedTripsViewProps> = ({
  savedTrips,
  onSelectTrip,
  onDeleteTrip,
  onStartNewPlan
}) => {
  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#fef3c7] text-[#92400e] text-xs font-semibold mb-2">
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>My Devotional Journeys</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#2d1502] tracking-tight">
            Saved Pilgrimages & Itineraries
          </h1>
          <p className="text-xs sm:text-sm text-[#735a4a]">
            Review, refine, and print your customized spiritual travel plans.
          </p>
        </div>

        <button
          onClick={onStartNewPlan}
          className="btn-saffron-primary px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-sm self-start sm:self-auto"
        >
          <Sparkles className="w-4 h-4" />
          <span>Plan New Pilgrimage</span>
        </button>
      </div>

      {/* Grid of Saved Trips */}
      {savedTrips.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-[#e8dacd] space-y-4 max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-full bg-[#faf6ee] mx-auto flex items-center justify-center text-[#800000]">
            <Heart className="w-8 h-8 text-[#d97706]" />
          </div>
          <h3 className="font-serif text-xl font-bold text-[#2d1502]">
            No Saved Pilgrimages Yet
          </h3>
          <p className="text-xs text-[#735a4a] leading-relaxed">
            Use the AI Pilgrimage Planner or explore sacred destinations to create and bookmark your customized devotional itineraries.
          </p>
          <button
            onClick={onStartNewPlan}
            className="btn-saffron-primary px-6 py-2.5 rounded-xl text-xs font-semibold"
          >
            Create Your First Itinerary
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedTrips.map((trip) => (
            <div
              key={trip.id}
              className="bg-white rounded-2xl border border-[#e8dacd] overflow-hidden shadow-2xs hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full bg-[#fef3c7] text-[#92400e] font-semibold text-[11px]">
                    {trip.durationDays} Days / {trip.budgetPace}
                  </span>
                  <button
                    onClick={() => onDeleteTrip(trip.id)}
                    className="p-1.5 text-[#9c8272] hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
                    title="Remove from saved"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <h3 className="font-serif text-xl font-bold text-[#2d1502] line-clamp-2">
                  {trip.title}
                </h3>

                <p className="text-xs text-[#5c3d2e] line-clamp-2 leading-relaxed">
                  {trip.summary}
                </p>

                <div className="pt-3 border-t border-[#f2e7dc] space-y-1.5 text-xs text-[#735a4a]">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#d97706]" />
                      <span className="line-clamp-1">{trip.destinations.join(', ')}</span>
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#8c7462]">
                      Est. Total: <strong className="text-[#800000]">₹{trip.estimatedTotalCost.toLocaleString('en-IN')}</strong>
                    </span>
                    <span className="text-[#27ae60] font-medium">
                      {trip.seniorFriendly ? '✓ Senior Safe' : ''}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-4 bg-[#faf6ee] border-t border-[#ebdccf] flex items-center justify-between gap-2">
                <button
                  onClick={() => onSelectTrip(trip)}
                  className="w-full btn-saffron-primary py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 shadow-2xs"
                >
                  <span>View & Refine Timeline</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
