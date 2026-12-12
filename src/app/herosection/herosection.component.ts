import { Component, AfterViewInit, OnDestroy, ElementRef } from '@angular/core';
import gsap from 'gsap';

@Component({
  selector: 'app-herosection',
  templateUrl: './herosection.component.html',
  styleUrls: ['./herosection.component.css']
})
export class HerosectionComponent implements AfterViewInit, OnDestroy {
  private ctx: gsap.Context | null = null;

  constructor(private el: ElementRef) {}

  ngAfterViewInit(): void {
    this.ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          // Release inline GSAP styles so CSS rules take full control
          gsap.set('.hero-btn-group a, .trust-item', { clearProps: 'all' });
        }
      });

      // 1. Hero banner container smooth scale and fade
      tl.from('.hero', {
        opacity: 0,
        scale: 0.98,
        y: 20,
        duration: 1.1,
        ease: 'power3.out'
      });

      // 2. Kicker badge smooth slide from left
      tl.from('.kicker-badge', {
        opacity: 0,
        x: -30,
        duration: 0.7,
        ease: 'back.out(1.7)'
      }, '-=0.7');

      // 3. Hero headline smooth reveal
      tl.from('.hero-title', {
        opacity: 0,
        y: 30,
        duration: 0.85,
        ease: 'power3.out'
      }, '-=0.5');

      // 4. Hero description
      tl.from('.hero-description', {
        opacity: 0,
        y: 20,
        duration: 0.7
      }, '-=0.55');

      // 5. Button group staggered pop — use fromTo so final state is always opacity:1
      tl.fromTo('.hero-btn-group a',
        { opacity: 0, y: 18, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.12,
          duration: 0.65,
          ease: 'back.out(1.5)',
          clearProps: 'opacity,transform'
        },
        '-=0.4'
      );

      // 6. Trust indicators row staggered lift — use fromTo for guaranteed final state
      tl.fromTo('.trust-item',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'opacity,transform'
        },
        '-=0.3'
      );

    }, this.el.nativeElement);
  }

  ngOnDestroy(): void {
    if (this.ctx) {
      this.ctx.revert();
    }
  }
}
