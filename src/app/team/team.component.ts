import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';
import gsap from 'gsap';

@Component({
  selector: 'app-team',
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.css']
})
export class TeamComponent implements AfterViewInit, OnDestroy {
  @ViewChild('cardsContainer') cardsContainer!: ElementRef<HTMLDivElement>;
  private ctx: gsap.Context | null = null;
  private observer: IntersectionObserver | null = null;

  constructor(private el: ElementRef) {}

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.playEntranceAnimation();
          this.observer?.disconnect();
        }
      });
    }, { threshold: 0.15 });

    this.observer.observe(this.el.nativeElement);
  }

  playEntranceAnimation(): void {
    this.ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.team-header-block .kicker-badge', {
        opacity: 0,
        x: -25,
        duration: 0.6
      });

      tl.from('.team-header-block .headline-two-tone', {
        opacity: 0,
        y: 25,
        duration: 0.75
      }, '-=0.4');

      tl.from('.team-header-block .subtitle-text', {
        opacity: 0,
        y: 20,
        duration: 0.65
      }, '-=0.5');

      tl.from('.card', {
        opacity: 0,
        y: 45,
        scale: 0.94,
        stagger: 0.12,
        duration: 0.75,
        ease: 'back.out(1.4)'
      }, '-=0.4');

    }, this.el.nativeElement);
  }

  scrollCards(dir: number): void {
    if (this.cardsContainer) {
      this.cardsContainer.nativeElement.scrollBy({
        left: dir * 250,
        behavior: 'smooth'
      });
    }
  }

  ngOnDestroy(): void {
    if (this.observer) this.observer.disconnect();
    if (this.ctx) this.ctx.revert();
  }
}
