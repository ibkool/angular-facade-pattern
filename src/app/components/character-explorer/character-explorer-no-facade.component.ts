import {
  Component,
  inject,
  ChangeDetectionStrategy,
  signal,
  computed,
  resource,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StarWarsService } from '../../services/star-wars.service';
import { CommonModule } from '@angular/common';
import { characterListComponent } from '../character-list/character-list.component';
import { CharacterDetailsComponent } from '../character-details/character-details.component';
import { firstValueFrom } from 'rxjs';
import { Character, characterResponse, ViewModel } from '../../models/models';
import { extractCharacterId } from '../../utils/utils';

@Component({
  selector: 'app-character-explorer-no-facade',
  imports: [CommonModule, FormsModule, characterListComponent, CharacterDetailsComponent],
  templateUrl: './character-explorer.component.html',
  styleUrl: './character-explorer.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CharacterExplorerNoFacadeComponent {
  readonly #service = inject(StarWarsService);

  /** State */
  readonly searchTerm = signal('');
  readonly page = signal(1);
  readonly selectedCharacterUrl = signal<string | null>(null);

  /** Derived search params */
  readonly #searchParams = computed(() => ({
    search: this.searchTerm().trim(),
    page: this.page(),
  }));

  /** Resource: character list */
  readonly characterResource = resource<characterResponse, { search: string; page: number }>({
    params: () => this.#searchParams(),
    loader: ({ params }) =>
      firstValueFrom(this.#service.searchCharacter(params.search, params.page)).catch((error) => {
        // Convert HttpErrorResponse to Error instance
        const errorMessage =
          error?.message || error?.error?.message || 'Failed to search characters';
        throw new Error(errorMessage);
      }),
  });

  /** character derived signals */
  readonly character = computed(() => this.characterResource.value()?.results ?? []);

  readonly totalCount = computed(() => this.characterResource.value()?.count ?? 0);

  readonly hasNext = computed(() => !!this.characterResource.value()?.next);

  readonly hasPrevious = computed(() => !!this.characterResource.value()?.previous);

  /** Resource: Selected character */
  readonly #characterId = computed(() => extractCharacterId(this.selectedCharacterUrl()));

  readonly selectedCharacterResource = resource<Character, string | null>({
    params: () => this.#characterId(),
    loader: ({ params }) => {
      if (!params || params === '0') {
        return Promise.resolve(null as any);
      }
      return firstValueFrom(this.#service.getCharacter(params)).catch((error) => {
        const errorMessage = error?.message || error?.error?.message || 'Failed to load character';
        throw new Error(errorMessage);
      });
    },
  });

  private readonly selectedCharacter = computed(
    () => this.selectedCharacterResource.value() ?? null
  );

  /** View model */
  protected readonly vm = computed<ViewModel>(() => ({
    searchTerm: this.searchTerm(),
    page: this.page(),
    character: this.character(),
    selectedCharacter: this.selectedCharacter(),
    loading: this.characterResource.isLoading() || this.selectedCharacterResource.isLoading(),
    error:
      this.characterResource.error()?.message ??
      this.selectedCharacterResource.error()?.message ??
      null,
    hasNext: this.hasNext(),
    hasPrevious: this.hasPrevious(),
    totalCount: this.totalCount(),
  }));

  protected searchChange(searchTerm: string): void {
    if (searchTerm.trim() !== this.searchTerm().trim()) {
      this.page.set(1);
    }

    this.searchTerm.set(searchTerm);
  }

  protected nextPage(): void {
    const currentPage = this.page();
    this.page.set(currentPage + 1);
  }

  protected previousPage(): void {
    const currentPage = this.page();
    if (currentPage > 1) {
      this.page.set(currentPage - 1);
    }
  }

  protected selectCharacter(url: string): void {
    this.selectedCharacterUrl.set(url);
  }
}
