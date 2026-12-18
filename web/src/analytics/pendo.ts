import type { Trip } from "../api/trips";

// Pendo Track Events. The Pendo agent attaches the current visitor and account to
// every event, so the properties never include them.
type TrackProperties = Record<string, string | number | boolean>;

interface PendoAgent {
  track: (eventName: string, properties?: TrackProperties) => void;
}

declare global {
  interface Window {
    pendo?: PendoAgent;
  }
}

/** Sends a Pendo Track Event. Does nothing when the Pendo agent isn't loaded, and never throws. */
export function trackEvent(eventName: string, properties: TrackProperties = {}): void {
  try {
    window.pendo?.track(eventName, properties);
  } catch (e) {
    console.warn(`Pendo track event "${eventName}" failed`, e);
  }
}

/** The properties every trip event sends: where, how long and how many travelers. */
export function tripProperties(trip: Omit<Trip, "id">): TrackProperties {
  const days = Math.round((Date.parse(trip.endDate) - Date.parse(trip.startDate)) / 86_400_000) + 1;
  return {
    destination: trip.destination.slice(0, 100),
    travelers: trip.travelers,
    start_date: trip.startDate,
    end_date: trip.endDate,
    ...(Number.isFinite(days) ? { trip_length_days: days } : {}),
  };
}
