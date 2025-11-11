export interface Character {
  id: number;
  name: string;
  height: number;
  mass: number;
  hairColor: string;
  skinColor: string;
  eyeColor: string;
  gender: string;
  homeworld: string;
  image: string;
  wiki?: string;
  birthYear?: string; // From SWAPI (e.g., "19BBY", "unknown")
  born?: number; // From starwars-api
  bornLocation?: string;
  died?: number;
  diedLocation?: string;
  species?: string;
  cybernetics?: string;
  affiliations?: string[];
  masters?: string[];
  apprentices?: string[];
  formerAffiliations?: string[];
}

export interface characterResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Character[];
}

export interface ViewModel {
  searchTerm: string;
  page: number;
  character: Character[];
  selectedCharacter: Character | null;
  loading: boolean;
  error: string | null;
  hasNext: boolean;
  hasPrevious: boolean;
  totalCount: number;
}

