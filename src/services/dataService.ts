import { DESTINATIONS } from '../data/destinationsData';
import { TEMPLES } from '../data/templesData';
import { FESTIVALS } from '../data/festivalsData';
import { SAMPLE_SAVED_TRIPS, MOCK_NEARBY_PLACES } from '../data/mockTrips';
import { Destination, Temple, Festival, SavedTrip, NearByPlace, ReligionTradition, DestinationCategory } from '../types';

const STORAGE_KEY_SAVED_TRIPS = 'yatra_ai_saved_trips';
const STORAGE_KEY_USER_FAVORITES = 'yatra_ai_favorite_destinations';

export const dataService = {
  // Destinations
  getAllDestinations(): Destination[] {
    return DESTINATIONS;
  },

  getDestinationBySlug(slug: string): Destination | undefined {
    return DESTINATIONS.find(d => d.slug.toLowerCase() === slug.toLowerCase() || d.id === slug);
  },

  searchDestinations(query: string, tradition?: ReligionTradition | 'All', category?: DestinationCategory | 'All', state?: string): Destination[] {
    return DESTINATIONS.filter(dest => {
      const matchesQuery = !query || 
        dest.name.toLowerCase().includes(query.toLowerCase()) ||
        dest.state.toLowerCase().includes(query.toLowerCase()) ||
        dest.tagline.toLowerCase().includes(query.toLowerCase()) ||
        dest.tags.some(t => t.toLowerCase().includes(query.toLowerCase()));

      const matchesTradition = !tradition || tradition === 'All' || dest.traditions.includes(tradition);
      const matchesCategory = !category || category === 'All' || dest.categories.includes(category);
      const matchesState = !state || state === 'All' || dest.state.toLowerCase() === state.toLowerCase();

      return matchesQuery && matchesTradition && matchesCategory && matchesState;
    });
  },

  getFeaturedDestinations(): Destination[] {
    return [...DESTINATIONS].sort((a, b) => b.popularityScore - a.popularityScore).slice(0, 6);
  },

  // Temples
  getAllTemples(): Temple[] {
    return TEMPLES;
  },

  getTempleBySlug(slug: string): Temple | undefined {
    return TEMPLES.find(t => t.slug === slug || t.id === slug);
  },

  getTemplesByDestinationId(destId: string): Temple[] {
    return TEMPLES.filter(t => t.destinationId === destId);
  },

  searchTemples(query: string, tradition?: ReligionTradition | 'All', seniorOnly?: boolean): Temple[] {
    return TEMPLES.filter(temple => {
      const matchesQuery = !query ||
        temple.name.toLowerCase().includes(query.toLowerCase()) ||
        temple.destinationName.toLowerCase().includes(query.toLowerCase()) ||
        temple.mainDeity.toLowerCase().includes(query.toLowerCase());

      const matchesTradition = !tradition || tradition === 'All' || temple.tradition === tradition;
      const matchesSenior = !seniorOnly || (temple.accessibility.wheelchairAvailable || temple.accessibility.seniorCitizenQueue);

      return matchesQuery && matchesTradition && matchesSenior;
    });
  },

  // Festivals
  getAllFestivals(): Festival[] {
    return FESTIVALS;
  },

  getFestivalsByDestination(destId: string): Festival[] {
    return FESTIVALS.filter(f => f.destinationId === destId);
  },

  // Nearby discovery
  getNearbyPlaces(userLat?: number, userLng?: number): NearByPlace[] {
    return MOCK_NEARBY_PLACES;
  },

  // Saved Trips (Local Persistence with default samples)
  getSavedTrips(): SavedTrip[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_SAVED_TRIPS);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Failed to load trips from storage', e);
    }
    return SAMPLE_SAVED_TRIPS;
  },

  saveTrip(trip: SavedTrip): void {
    const current = this.getSavedTrips();
    const existingIndex = current.findIndex(t => t.id === trip.id);
    let updated: SavedTrip[];
    if (existingIndex >= 0) {
      updated = [...current];
      updated[existingIndex] = trip;
    } else {
      updated = [trip, ...current];
    }
    try {
      localStorage.setItem(STORAGE_KEY_SAVED_TRIPS, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to persist trip', e);
    }
  },

  deleteTrip(tripId: string): void {
    const current = this.getSavedTrips().filter(t => t.id !== tripId);
    try {
      localStorage.setItem(STORAGE_KEY_SAVED_TRIPS, JSON.stringify(current));
    } catch (e) {
      console.error('Failed to remove trip', e);
    }
  },

  // Favorites
  getFavorites(): string[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_USER_FAVORITES);
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return ['varanasi', 'ayodhya', 'tirupati'];
  },

  toggleFavorite(destId: string): boolean {
    const current = this.getFavorites();
    let updated: string[];
    const exists = current.includes(destId);
    if (exists) {
      updated = current.filter(id => id !== destId);
    } else {
      updated = [...current, destId];
    }
    try {
      localStorage.setItem(STORAGE_KEY_USER_FAVORITES, JSON.stringify(updated));
    } catch (e) {}
    return !exists;
  }
};
