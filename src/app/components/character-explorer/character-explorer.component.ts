import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StarWarsFacade } from '../../facades/star-wars.facade';
import { CommonModule } from '@angular/common';
import { characterListComponent } from '../character-list/character-list.component';
import { CharacterDetailsComponent } from '../character-details/character-details.component';

@Component({
  selector: 'app-character-explorer',
  imports: [CommonModule, FormsModule, characterListComponent, CharacterDetailsComponent],
  templateUrl: './character-explorer.component.html',
  styleUrl: './character-explorer.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CharacterExplorerComponent {
  protected readonly facade = inject(StarWarsFacade);
  protected readonly vm = this.facade.vm;

  protected searchChange(searchTerm: string): void {
    this.facade.setSearchTerm(searchTerm);
  }

  protected nextPage(): void {
    const currentPage = this.facade.page();
    this.facade.setPage(currentPage + 1);
  }

  protected previousPage(): void {
    const currentPage = this.facade.page();
    if (currentPage > 1) {
      this.facade.setPage(currentPage - 1);
    }
  }

  protected selectCharacter(url: string): void {
    this.facade.selectCharacter(url);
  }
}
