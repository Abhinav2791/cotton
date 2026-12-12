import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-team2',
  templateUrl: './team2.component.html',
  styleUrls: ['./team2.component.css']
})
export class Team2Component {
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
