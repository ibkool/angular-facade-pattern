import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Character } from '../../models/models';
import { SearchBarComponent } from '../search-bar/search-bar.component';

@Component({
  selector: 'app-character-list',
  standalone: true,
  imports: [CommonModule, SearchBarComponent],
  templateUrl: './character-list.component.html',
  styleUrl: './character-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class characterListComponent {
  character = input<Character[]>([]);
  selectedCharacter = input<Character | null>(null);
  totalCount = input<number>(0);
  loading = input<boolean>(false);
  error = input<string | null>(null);
  hasNext = input<boolean>(false);
  hasPrevious = input<boolean>(false);
  currentPage = input<number>(1);

  characterSelected = output<string>();
  nextPage = output<void>();
  previousPage = output<void>();
  searchChange = output<string>();

  onSelectCharacter(url: string): void {
    this.characterSelected.emit(url);
  }

  onNextPage(): void {
    this.nextPage.emit();
  }

  onPreviousPage(): void {
    this.previousPage.emit();
  }
}

