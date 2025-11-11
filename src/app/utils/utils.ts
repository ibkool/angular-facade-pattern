import { Character } from '../models/models';

// SWAPI response interface
export interface SwapiCharacter {
  name: string;
  height: string;
  mass: string;
  hair_color: string;
  skin_color: string;
  eye_color: string;
  birth_year: string;
  gender: string;
  homeworld: string;
  url: string;
  [key: string]: any;
}

/**
 * Extracts ID from SWAPI URL (e.g., "https://swapi.dev/api/people/1/" -> 1)
 * @param url - The SWAPI URL containing the character ID
 * @returns The extracted ID as a number, or null if not found
 */
export function extractIdFromUrl(url: string): number | null {
  const match = url.match(/\/people\/(\d+)\/?$/);
  return match ? parseInt(match[1], 10) : null;
}

/**
 * Extracts character ID from URL or numeric string
 * Handles both SWAPI URL format (e.g., "https://swapi.dev/api/people/1/") and plain numeric IDs (e.g., "1")
 * @param url - The URL or ID string
 * @returns The extracted ID as a string, or null if not found
 */
export function extractCharacterId(url: string | null): string | null {
  if (!url) return null;
  
  // Try to extract ID from SWAPI URL format (e.g., "https://swapi.dev/api/people/1/")
  const swapiMatch = url.match(/\/people\/(\d+)\/?$/);
  if (swapiMatch) {
    return swapiMatch[1];
  }
  
  // If it's already just a number (ID), use it directly
  const numericMatch = url.match(/^(\d+)$/);
  if (numericMatch) {
    return numericMatch[1];
  }
  
  // Invalid URL/ID
  return null;
}

/**
 * Maps SWAPI character to our Character interface
 * @param swapiCharacter - The character data from SWAPI
 * @returns A Character object with mapped fields
 */
export function mapSwapiToCharacter(swapiCharacter: SwapiCharacter): Character {
  const id = extractIdFromUrl(swapiCharacter.url);
  
  return {
    id: id ?? 0,
    name: swapiCharacter.name,
    height: parseFloat(swapiCharacter.height) || 0,
    mass: parseFloat(swapiCharacter.mass.replace(/[^0-9.]/g, '')) || 0, // Remove non-numeric chars
    hairColor: swapiCharacter.hair_color,
    skinColor: swapiCharacter.skin_color,
    eyeColor: swapiCharacter.eye_color,
    gender: swapiCharacter.gender,
    homeworld: swapiCharacter.homeworld,
    image: '', // Will be populated when fetching full details
    birthYear: swapiCharacter.birth_year // Use data as it comes from API
  };
}

