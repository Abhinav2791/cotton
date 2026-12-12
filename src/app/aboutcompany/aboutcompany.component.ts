import { Component, AfterViewInit, OnDestroy, ElementRef } from '@angular/core';
import gsap from 'gsap';

@Component({
  selector: 'app-aboutcompany',
  templateUrl: './aboutcompany.component.html',
  styleUrls: ['./aboutcompany.component.css']
})
export class AboutcompanyComponent implements AfterViewInit, OnDestroy {
  private ctx: gsap.Context | null = null;
  private observer: IntersectionObserver | null = null;

  constructor(private el: ElementRef) {}

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.playAnimation();
          this.observer?.disconnect();
        }
      });
    }, { threshold: 0.15 });

    this.observer.observe(this.el.nativeElement);
  }

  playAnimation(): void {
    this.ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.about-brand-box', {
        opacity: 0,
        x: -40,
        duration: 0.9
      });

      tl.from('.trust-badge-card', {
        opacity: 0,
        y: 20,
        scale: 0.95,
        duration: 0.7,
        ease: 'back.out(1.5)'
      }, '-=0.5');

      tl.from('.about-content .kicker-badge', {
        opacity: 0,
        x: 20,
        duration: 0.6
      }, '-=0.6');

      tl.from('.about-content .headline-two-tone', {
        opacity: 0,
        y: 25,
        duration: 0.8
      }, '-=0.5');

      tl.from('.about-content .subtitle-text', {
        opacity: 0,
        y: 20,
        duration: 0.7
      }, '-=0.5');

      tl.from('.stat-card', {
        opacity: 0,
        y: 30,
        scale: 0.92,
        stagger: 0.14,
        duration: 0.7,
        ease: 'back.out(1.6)'
      }, '-=0.4');

    }, this.el.nativeElement);
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
    if (this.ctx) {
      this.ctx.revert();
    }
  }
}
