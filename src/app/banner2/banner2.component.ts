import { Component, AfterViewInit, OnDestroy, ElementRef } from '@angular/core';
import gsap from 'gsap';

@Component({
  selector: 'app-banner2',
  templateUrl: './banner2.component.html',
  styleUrls: ['./banner2.component.css']
})
export class Banner2Component implements AfterViewInit, OnDestroy {
  private ctx: gsap.Context | null = null;

  constructor(private el: ElementRef) {}

  ngAfterViewInit(): void {
    this.ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero', {
        opacity: 0,
        scale: 0.98,
        y: 20,
        duration: 1.1,
        ease: 'power3.out'
      });

      tl.from('.kicker-badge', {
        opacity: 0,
        x: -30,
        duration: 0.7,
        ease: 'back.out(1.7)'
      }, '-=0.7');

      tl.from('.hero-title', {
        opacity: 0,
        y: 30,
        duration: 0.85,
        ease: 'power3.out'
      }, '-=0.5');

      tl.from('.hero-description', {
        opacity: 0,
        y: 20,
        duration: 0.7
      }, '-=0.55');

      tl.from('.hero-btn-group a', {
        opacity: 0,
        y: 18,
        scale: 0.95,
        stagger: 0.12,
        duration: 0.65,
        ease: 'back.out(1.5)'
      }, '-=0.4');

      tl.from('.trust-item', {
        opacity: 0,
        y: 20,
        stagger: 0.1,
        duration: 0.6,
        ease: 'power2.out'
      }, '-=0.3');

    }, this.el.nativeElement);
  }

  ngOnDestroy(): void {
    if (this.ctx) {
      this.ctx.revert();
    }
  }
}
