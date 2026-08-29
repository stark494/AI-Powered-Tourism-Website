import React, { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { MobileNav } from './components/layout/MobileNav';

// Home Components
import { HeroSection } from './components/home/HeroSection';
import { PopularDestinations } from './components/home/PopularDestinations';
import { QuickAIPlannerCard } from './components/home/QuickAIPlannerCard';
import { TrustSection } from './components/home/TrustSection';
import { TestimonialsSection } from './components/home/TestimonialsSection';

// Destination Components
import { DestinationExplorer } from './components/destinations/DestinationExplorer';
import { DestinationDetail } from './components/destinations/DestinationDetail';

// Temple Components
import { TempleExplorer } from './components/temples/TempleExplorer';
import { TempleDetail } from './components/temples/TempleDetail';

// Planner Components
import { AIItineraryWizard } from './components/planner/AIItineraryWizard';
import { ItineraryTimeline } from './components/planner/ItineraryTimeline';
import { BudgetCalculator } from './components/planner/BudgetCalculator';

// Trips & Chat
import { SavedTripsView } from './components/trips/SavedTripsView';
import { AIChatModal } from './components/ai/AIChatModal';

// Data & Types
import { DESTINATIONS } from './data/destinationsData';
import { TEMPLES } from './data/templesData';
import { MOCK_TRIPS } from './data/mockTrips';
import { PilgrimageItinerary, Destination, Temple } from './types';
import { Sparkles, Heart, Flame } from 'lucide-react';

export default function App() {
  // Navigation & View State
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedDestSlug, setSelectedDestSlug] = useState<string | null>(null);
  const [selectedTempleSlug, setSelectedTempleSlug] = useState<string | null>(null);
  
  // Itinerary & Planner State
  const [currentItinerary, setCurrentItinerary] = useState<PilgrimageItinerary | null>(null);
  const [plannerParams, setPlannerParams] = useState<{
    destination?: string;
    from?: string;
    days?: number;
    travelerType?: string;
    seniorFriendly?: boolean;
  }>({});

  // Saved Trips & Favorites (Persistent in state + LocalStorage)
  const [savedTrips, setSavedTrips] = useState<PilgrimageItinerary[]>(() => {
    const saved = localStorage.getItem('yatra_saved_trips');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return MOCK_TRIPS; }
    }
    return MOCK_TRIPS;
  });

  const [favoriteSlugs, setFavoriteSlugs] = useState<string[]>(() => {
    const saved = localStorage.getItem('yatra_favorites');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return ['varanasi', 'ujjain', 'tirupati']; }
    }
    return ['varanasi', 'ujjain', 'tirupati'];
  });

  // AI Chat Assistant Modal State
  const [isAIChatOpen, setIsAIChatOpen] = useState<boolean>(false);
  const [chatInitialPrompt, setChatInitialPrompt] = useState<string>('');

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('yatra_saved_trips', JSON.stringify(savedTrips));
  }, [savedTrips]);

  useEffect(() => {
    localStorage.setItem('yatra_favorites', JSON.stringify(favoriteSlugs));
  }, [favoriteSlugs]);

  // Favorite toggle
  const toggleFavorite = (slug: string) => {
    setFavoriteSlugs(prev => 
      prev.includes(slug) ? prev.filter(s => s !== slug) : [...prev, slug]
    );
  };

  // Save itinerary to trips
  const handleSaveTrip = (itinerary: PilgrimageItinerary) => {
    if (!savedTrips.some(t => t.id === itinerary.id)) {
      setSavedTrips([itinerary, ...savedTrips]);
    }
  };

  const handleDeleteTrip = (tripId: string) => {
    setSavedTrips(savedTrips.filter(t => t.id !== tripId));
  };

  // Open Destination Detail
  const handleSelectDestination = (slug: string) => {
    setSelectedDestSlug(slug);
    setActiveTab('destination-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Open Temple Detail
  const handleSelectTemple = (slug: string) => {
    setSelectedTempleSlug(slug);
    setActiveTab('temple-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Start planner with prefilled destination
  const handlePlanForDestination = (destName: string) => {
    setPlannerParams({ destination: destName, days: 3, seniorFriendly: true });
    setActiveTab('planner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Start planner from Hero Search
  const handleHeroPlanTrip = (params: {
    destination: string;
    fromLocation: string;
    durationDays: number;
    travelerType: string;
    seniorFriendly: boolean;
  }) => {
    setPlannerParams({
      destination: params.destination,
      from: params.fromLocation,
      days: params.durationDays,
      travelerType: params.travelerType,
      seniorFriendly: params.seniorFriendly
    });
    setActiveTab('planner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Itinerary generated by AI Wizard
  const handleItineraryGenerated = (itinerary: PilgrimageItinerary) => {
    setCurrentItinerary(itinerary);
    setActiveTab('timeline');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Open AI chat with specific prompt
  const handleOpenAIChatWithPrompt = (prompt: string) => {
    setChatInitialPrompt(prompt);
    setIsAIChatOpen(true);
  };

  // Find active entities
  const activeDestination: Destination | undefined = DESTINATIONS.find(
    d => d.slug === selectedDestSlug || d.id === selectedDestSlug
  );

  const activeTemple: Temple | undefined = TEMPLES.find(
    t => t.slug === selectedTempleSlug || t.id === selectedTempleSlug
  );

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2D241E] font-sans flex flex-col antialiased selection:bg-[#D97706]/20 selection:text-[#7C2D12]">
      
      {/* Top Main Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAIChat={() => {
          setChatInitialPrompt('');
          setIsAIChatOpen(true);
        }}
        savedTripsCount={savedTrips.length}
      />

      {/* Main App Body */}
      <main className="flex-1 pb-20 md:pb-12">
        
        {/* VIEW 1: HOME */}
        {activeTab === 'home' && (
          <div>
            <HeroSection
              onPlanTrip={handleHeroPlanTrip}
              onSelectDestination={handleSelectDestination}
              onOpenAIChatWithPrompt={handleOpenAIChatWithPrompt}
            />

            <PopularDestinations
              onSelectDestination={handleSelectDestination}
              onPlanTripForDestination={handlePlanForDestination}
              favoriteSlugs={favoriteSlugs}
              onToggleFavorite={toggleFavorite}
            />

            <QuickAIPlannerCard
              onCustomPromptPlan={(prompt) => handleOpenAIChatWithPrompt(`Generate an itinerary for: ${prompt}`)}
            />

            <TrustSection />

            <TestimonialsSection />
          </div>
        )}

        {/* VIEW 2: DESTINATIONS EXPLORER */}
        {activeTab === 'destinations' && (
          <DestinationExplorer
            onSelectDestination={handleSelectDestination}
            onPlanTripForDestination={handlePlanForDestination}
            favoriteSlugs={favoriteSlugs}
            onToggleFavorite={toggleFavorite}
          />
        )}

        {/* VIEW 3: DESTINATION DETAIL */}
        {activeTab === 'destination-detail' && activeDestination && (
          <DestinationDetail
            destination={activeDestination}
            onBack={() => setActiveTab('destinations')}
            onSelectTemple={handleSelectTemple}
            onPlanTripForDestination={handlePlanForDestination}
            onOpenAIChatWithPrompt={handleOpenAIChatWithPrompt}
            isFavorite={favoriteSlugs.includes(activeDestination.slug)}
            onToggleFavorite={toggleFavorite}
          />
        )}

        {/* VIEW 4: TEMPLES EXPLORER */}
        {activeTab === 'temples' && (
          <TempleExplorer
            onSelectTemple={handleSelectTemple}
            onPlanTripForTemple={handlePlanForDestination}
          />
        )}

        {/* VIEW 5: TEMPLE DETAIL */}
        {activeTab === 'temple-detail' && activeTemple && (
          <TempleDetail
            temple={activeTemple}
            onBack={() => setActiveTab('temples')}
            onPlanTripForTemple={handlePlanForDestination}
            onOpenAIChatWithPrompt={handleOpenAIChatWithPrompt}
          />
        )}

        {/* VIEW 6: AI PLANNER WIZARD */}
        {activeTab === 'planner' && (
          <AIItineraryWizard
            onItineraryGenerated={handleItineraryGenerated}
            initialDestination={plannerParams.destination}
            initialFrom={plannerParams.from || 'New Delhi'}
            initialDays={plannerParams.days || 3}
            initialTravelerType={plannerParams.travelerType || 'Family'}
            initialSeniorFriendly={plannerParams.seniorFriendly !== undefined ? plannerParams.seniorFriendly : true}
          />
        )}

        {/* VIEW 7: ITINERARY TIMELINE VIEW */}
        {activeTab === 'timeline' && currentItinerary && (
          <ItineraryTimeline
            itinerary={currentItinerary}
            onSaveTrip={handleSaveTrip}
            isSaved={savedTrips.some(t => t.id === currentItinerary.id)}
            onBackToWizard={() => setActiveTab('planner')}
            onOpenAIChatWithPrompt={handleOpenAIChatWithPrompt}
          />
        )}

        {/* VIEW 8: BUDGET CALCULATOR */}
        {activeTab === 'budget' && (
          <BudgetCalculator />
        )}

        {/* VIEW 9: SAVED TRIPS */}
        {activeTab === 'trips' && (
          <SavedTripsView
            savedTrips={savedTrips}
            onSelectTrip={(itinerary) => {
              setCurrentItinerary(itinerary);
              setActiveTab('timeline');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onDeleteTrip={handleDeleteTrip}
            onStartNewPlan={() => setActiveTab('planner')}
          />
        )}

      </main>

      {/* Persistent Floating AI Guide Quick Trigger */}
      <button
        id="floating-ai-guide-button"
        onClick={() => {
          setChatInitialPrompt('');
          setIsAIChatOpen(true);
        }}
        className="fixed bottom-20 md:bottom-6 right-5 z-40 bg-[#7C2D12] hover:bg-[#5A200D] text-white p-3.5 sm:px-4 sm:py-3 rounded-full shadow-2xl flex items-center space-x-2 border border-white/30 hover:scale-105 transition-transform"
        title="Open AI Spiritual Companion"
      >
        <Sparkles className="w-5 h-5 text-[#FFC266] animate-pulse" />
        <span className="hidden sm:inline font-bold text-xs uppercase tracking-wider">Ask AI Guide</span>
      </button>

      {/* Global AI Chat Modal */}
      <AIChatModal
        isOpen={isAIChatOpen}
        onClose={() => setIsAIChatOpen(false)}
        initialPrompt={chatInitialPrompt}
        onSelectDestination={handleSelectDestination}
      />

      {/* Footer */}
      <Footer
        onSelectDestination={handleSelectDestination}
        onOpenPlanner={() => {
          setActiveTab('planner');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAIChat={() => {
          setChatInitialPrompt('');
          setIsAIChatOpen(true);
        }}
      />

      {/* Mobile Bottom Navigation Bar */}
      <MobileNav
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAIChat={() => {
          setChatInitialPrompt('');
          setIsAIChatOpen(true);
        }}
        onOpenPlanner={() => {
          setActiveTab('planner');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        savedTripsCount={savedTrips.length}
      />

    </div>
  );
}
