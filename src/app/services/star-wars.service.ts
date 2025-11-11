import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Character, characterResponse } from '../models/models';
import { SwapiCharacter, mapSwapiToCharacter } from '../utils/utils';

interface SwapicharacterResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: SwapiCharacter[];
}

@Injectable({
  providedIn: 'root',
})
export class StarWarsService {
  readonly #http = inject(HttpClient);
  readonly #swapiBaseUrl = 'https://swapi.dev/api';
  readonly #starwarsApiBaseUrl = 'https://rawcdn.githack.com/akabab/starwars-api/0.2.1/api';

  searchCharacter(search: string, page = 1): Observable<characterResponse> {
    let params = new HttpParams().set('page', page.toString());
    if (search.trim()) {
      params = params.set('search', search.trim());
    }

    return this.#http.get<SwapicharacterResponse>(`${this.#swapiBaseUrl}/people/`, { params }).pipe(
      map((response) => ({
        count: response.count,
        next: response.next,
        previous: response.previous,
        results: response.results.map((swapiCharacter) => mapSwapiToCharacter(swapiCharacter)),
      }))
    );
  }

  getCharacter(id: string | number): Observable<Character> {
    return this.#http.get<Character>(`${this.#starwarsApiBaseUrl}/id/${id}.json`);
  }
}
