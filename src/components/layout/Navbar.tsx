import React, { useState } from 'react';
import { 
  Sparkles, 
  Search, 
  MapPin, 
  Calendar, 
  Heart, 
  Compass, 
  Menu, 
  X, 
  User, 
  ShieldCheck, 
  SlidersHorizontal,
  Flame,
  Sun
} from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAIPlanner: () => void;
  onOpenAIChat: () => void;
  onOpenAuth: () => void;
  userLoggedIn: boolean;
  userName?: string;
  savedTripsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenAIPlanner,
  onOpenAIChat,
  onOpenAuth,
  userLoggedIn,
  userName = 'Devotee',
  savedTripsCount
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navLinks = [
    { id: 'home', label: 'Home', icon: Sun },
    { id: 'destinations', label: 'Sacred Destinations', icon: Compass },
    { id: 'temples', label: 'Temples & Shrines', icon: Flame },
    { id: 'festivals', label: 'Festivals Calendar', icon: Calendar },
    { id: 'planner', label: 'AI Trip Planner', icon: Sparkles, highlight: true },
    { id: 'nearme', label: 'Near Me', icon: MapPin },
    { id: 'trips', label: 'My Trips', icon: Heart, count: savedTripsCount }
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#E8E2D9] transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Identity */}
          <div 
            id="brand-logo"
            onClick={() => setActiveTab('home')}
            className="flex items-center space-x-3 cursor-pointer group select-none"
          >
            <div className="w-9 h-9 bg-[#D97706] rounded-full flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300">
              <Flame className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-serif text-2xl font-bold tracking-tight text-[#7C2D12]">
                  Yatra<span className="text-[#D97706]">AI</span>
                </span>
                <span className="text-[9px] uppercase tracking-widest px-2 py-0.5 bg-[#D97706]/15 text-[#B45309] rounded-sm font-bold border border-[#D97706]/30">
                  Pilgrimage
                </span>
              </div>
              <p className="text-[11px] text-[#5D544D] tracking-wide hidden sm:block">
                Personalized Pilgrimage Assistant
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6 text-xs uppercase tracking-widest font-semibold text-[#5D544D]">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => setActiveTab(link.id)}
                  className={`relative py-1 transition-all duration-150 flex items-center space-x-1.5 ${
                    isActive
                      ? 'text-[#D97706] border-b-2 border-[#D97706] font-bold'
                      : link.highlight
                      ? 'text-[#B45309] hover:text-[#7C2D12]'
                      : 'text-[#5D544D] hover:text-[#D97706]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#D97706]' : link.highlight ? 'text-[#D97706]' : 'text-[#9A8F85]'}`} />
                  <span>{link.label}</span>
                  {link.highlight && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D97706] animate-ping"></span>
                  )}
                  {typeof link.count === 'number' && link.count > 0 && (
                    <span className="ml-1 px-1.5 py-0.2 text-[9px] bg-[#7C2D12] text-white rounded-full font-bold">
                      {link.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Area (AI Assistant, AI Plan Button & Auth) */}
          <div className="hidden md:flex items-center space-x-3">
            
            {/* Quick AI Companion Trigger */}
            <button
              id="header-ai-chat-btn"
              onClick={onOpenAIChat}
              className="px-4 py-2 rounded-full border border-[#E8E2D9] bg-white hover:bg-[#FDFBF7] text-xs font-semibold text-[#7C2D12] flex items-center space-x-1.5 shadow-xs hover:border-[#D97706] transition-all"
              title="Ask YatraAI travel questions"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
              <span>Ask AI Guide</span>
            </button>

            {/* Primary Action Button */}
            <button
              id="header-plan-btn"
              onClick={onOpenAIPlanner}
              className="px-5 py-2.5 bg-[#7C2D12] hover:bg-[#5A200D] text-white rounded-full text-xs font-semibold shadow-lg shadow-amber-900/15 flex items-center space-x-2 transition-all hover:scale-[1.02]"
            >
              <Sparkles className="w-3.5 h-3.5 text-white" />
              <span>Start Planning</span>
            </button>

            {/* User Profile / Login */}
            <button
              id="header-user-btn"
              onClick={onOpenAuth}
              className="p-2.5 rounded-full border border-[#E8E2D9] bg-white hover:bg-[#FDFBF7] text-[#5D544D] hover:text-[#7C2D12] transition-colors"
              title={userLoggedIn ? `Signed in as ${userName}` : 'Sign In / Profile'}
            >
              <User className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              id="mobile-chat-btn"
              onClick={onOpenAIChat}
              className="p-2 rounded-full bg-[#D97706]/15 text-[#B45309]"
              aria-label="AI Guide"
            >
              <Sparkles className="w-4 h-4" />
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#2D241E] hover:bg-[#F5EFE6]"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E8E2D9] bg-[#FDFBF7] px-4 pt-3 pb-6 space-y-2 shadow-lg animate-in slide-in-from-top-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => {
                  setActiveTab(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider font-semibold ${
                  isActive
                    ? 'bg-[#D97706]/15 text-[#7C2D12]'
                    : 'text-[#5D544D] hover:bg-[#F5EFE6]'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#D97706]' : 'text-[#9A8F85]'}`} />
                  <span>{link.label}</span>
                </div>
                {typeof link.count === 'number' && link.count > 0 && (
                  <span className="px-2 py-0.5 text-[10px] bg-[#7C2D12] text-white rounded-full font-bold">
                    {link.count}
                  </span>
                )}
              </button>
            );
          })}

          <div className="pt-3 border-t border-[#E8E2D9] flex flex-col space-y-2">
            <button
              onClick={() => {
                onOpenAIPlanner();
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 bg-[#7C2D12] text-white rounded-full text-xs font-semibold flex items-center justify-center space-x-2 shadow-md hover:bg-[#5A200D]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Start Planning Pilgrimage</span>
            </button>
            <button
              onClick={() => {
                onOpenAuth();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 rounded-full border border-[#E8E2D9] bg-white text-xs font-medium text-[#5D544D] flex items-center justify-center space-x-2"
            >
              <User className="w-4 h-4" />
              <span>{userLoggedIn ? `Account: ${userName}` : 'Sign In / Register'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
