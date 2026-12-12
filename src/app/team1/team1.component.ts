import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-team1',
  templateUrl: './team1.component.html',
  styleUrls: ['./team1.component.css']
})
export class Team1Component {
  @ViewChild('cardsContainer') cardsContainer!: ElementRef<HTMLDivElement>;

  scrollCards(dir: number): void {
    if (this.cardsContainer) {
      this.cardsContainer.nativeElement.scrollBy({
        left: dir * 250,
        behavior: 'smooth'
      });
    }
  }
}
