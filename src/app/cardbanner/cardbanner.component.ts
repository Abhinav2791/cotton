import { Component, AfterViewInit, OnDestroy, ElementRef } from '@angular/core';
import gsap from 'gsap';

@Component({
  selector: 'app-cardbanner',
  templateUrl: './cardbanner.component.html',
  styleUrls: ['./cardbanner.component.css']
})
export class CardbannerComponent implements AfterViewInit, OnDestroy {
  currentIndex = 0;
  currentCategory: 'residential' | 'commercial' = 'commercial';
  isDragging = false;
  private ctx: gsap.Context | null = null;
  private observer: IntersectionObserver | null = null;

  constructor(private el: ElementRef) {}

  residentialCards = [
    { title: 'Dental Cotton Rolls', class: 'user1', showExplore: true, button: 'Explore' },
    { title: 'Zig-Zag Pleats (500g)', class: 'user2', showExplore: false, button: 'Explore' },
    { title: 'Clinic Cotton Balls', class: 'user3', showExplore: false, button: 'Explore' },
    { title: 'Sterile Eye Pads', class: 'user4', showExplore: false, button: 'Explore' }
  ];

  commercialCards = [
    { title: 'Absorbent Roll (500g IP)', class: 'commercial1', showExplore: true, button: 'Explore' },
    { title: 'Surgical Roll (100g IP)', class: 'commercial2', showExplore: false, button: 'Explore' },
    { title: 'Jumbo Hospital Bale (1kg)', class: 'commercial3', showExplore: false, button: 'Explore' },
    { title: 'Orthopedic Cotton Padding', class: 'commercial4', showExplore: false, button: 'Explore' },
    { title: 'Absorbent Wool (200g)', class: 'commercial5', showExplore: false, button: 'Explore' }
  ];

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

      tl.from('.hero-section h1', {
        opacity: 0,
        y: 30,
        duration: 0.8
      });

      tl.from('.hero-section p', {
        opacity: 0,
        y: 20,
        duration: 0.7
      }, '-=0.5');

      tl.from('.buttons1', {
        opacity: 0,
        scale: 0.9,
        duration: 0.6,
        ease: 'back.out(1.5)'
      }, '-=0.4');

      this.animateCards();

    }, this.el.nativeElement);
  }

  animateCards(): void {
    gsap.fromTo(
      this.el.nativeElement.querySelectorAll('.card'),
      { opacity: 0, y: 35, scale: 0.94 },
      { opacity: 1, y: 0, scale: 1, duration: 0.65, stagger: 0.1, ease: 'back.out(1.4)' }
    );
  }

  toggleCategory(event: Event) {
    this.currentCategory = (event.target as HTMLInputElement).checked ? 'residential' : 'commercial';
    this.currentIndex = 0;
    setTimeout(() => this.animateCards(), 50);
  }

  getCurrentCards() {
    return this.currentCategory === 'residential' ? this.residentialCards : this.commercialCards;
  }

  getVisibleCards() {
    const cards = this.getCurrentCards();
    return cards.slice(this.currentIndex, this.currentIndex + 4);
  }

  next() {
    const cards = this.getCurrentCards();
    if (this.currentIndex + 4 < cards.length) {
      this.currentIndex += 1;
      setTimeout(() => this.animateCards(), 50);
    }
  }

  prev() {
    if (this.currentIndex > 0) {
      this.currentIndex -= 1;
      setTimeout(() => this.animateCards(), 50);
    }
  }

  isNextDisabled() {
    const cards = this.getCurrentCards();
    return this.currentIndex + 4 >= cards.length;
  }

  isPrevDisabled() {
    return this.currentIndex === 0;
  }

  startDrag() {
    this.isDragging = true;
    document.addEventListener('mousemove', this.onThumbDrag.bind(this));
    document.addEventListener('mouseup', this.stopDrag.bind(this));
  }

  stopDrag() {
    this.isDragging = false;
    document.removeEventListener('mousemove', this.onThumbDrag.bind(this));
    document.removeEventListener('mouseup', this.stopDrag.bind(this));
  }

  onThumbDrag(event: MouseEvent) {
    if (!this.isDragging) return;

    const track = document.querySelector('.scroll-bar-track') as HTMLElement;
    const trackRect = track.getBoundingClientRect();
    const offset = event.clientX - trackRect.left;
    const ratio = Math.min(Math.max(offset / trackRect.width, 0), 1);
    this.currentIndex = Math.round(ratio * (this.getCurrentCards().length - 4));
  }

  ngOnDestroy(): void {
    if (this.observer) this.observer.disconnect();
    if (this.ctx) this.ctx.revert();
  }
}
