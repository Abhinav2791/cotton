import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import gsap from 'gsap';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.component.html',
  styleUrls: ['./welcome.component.css']
})
export class WelcomeComponent implements AfterViewInit, OnDestroy {
  private tl: gsap.core.Timeline | null = null;

  constructor(private router: Router) {}

  ngAfterViewInit(): void {
    this.initGsapAnimation();
  }

  ngOnDestroy(): void {
    if (this.tl) {
      this.tl.kill();
    }
  }

  initGsapAnimation(): void {
    // Master GSAP Timeline
    this.tl = gsap.timeline({
      onComplete: () => {
        this.openMainPage();
      }
    });

    // 1. Initial State
    gsap.set('.cotton-origin', { scale: 0, opacity: 0, rotation: -20 });
    gsap.set('.origin-ripple', { scale: 0.4, opacity: 0 });
    gsap.set('.product-roll', { x: 0, y: 0, scale: 0, opacity: 0, rotation: -15 });
    gsap.set('.product-earbud', { x: 0, y: 0, scale: 0, opacity: 0, rotation: 15 });
    gsap.set('.product-surgical', { x: 0, y: 0, scale: 0, opacity: 0, rotation: 0 });

    // 2. Cotton Blooms into the exact center
    this.tl.to('.cotton-origin', {
      scale: 1,
      opacity: 1,
      rotation: 0,
      duration: 0.65,
      ease: 'elastic.out(1.1, 0.55)'
    });

    // 3. Shockwave ripples radiate out from the cotton
    this.tl.to('.origin-ripple', {
      scale: 2.2,
      opacity: 0.7,
      duration: 0.8,
      stagger: 0.18,
      ease: 'power2.out'
    }, '-=0.35');

    // 4. Products shoot / burst out directly from the cotton origin
    this.tl.to('.product-roll', {
      x: 210,
      y: -120,
      scale: 1,
      opacity: 1,
      rotation: 6,
      duration: 0.75,
      ease: 'back.out(2)'
    }, '-=0.5');

    this.tl.to('.product-earbud', {
      x: -210,
      y: -120,
      scale: 1,
      opacity: 1,
      rotation: -6,
      duration: 0.75,
      ease: 'back.out(2)'
    }, '-=0.68');

    this.tl.to('.product-surgical', {
      x: 0,
      y: 195,
      scale: 1,
      opacity: 1,
      rotation: 0,
      duration: 0.75,
      ease: 'back.out(2)'
    }, '-=0.68');

    // 5. Gentle breathing / floating hold
    this.tl.to('.cotton-origin', {
      scale: 1.08,
      duration: 0.45,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: 1
    }, '-=0.2');

    // 6. Smooth cinematic aperture zoom that opens the main page
    this.tl.to('.stage-center', {
      scale: 4,
      opacity: 0,
      filter: 'blur(10px)',
      duration: 0.45,
      ease: 'power3.in'
    }, '+=0.1');

    this.tl.to('.preloader-canvas', {
      opacity: 0,
      duration: 0.35,
      ease: 'power2.out'
    }, '-=0.3');
  }

  openMainPage(): void {
    if (this.tl) {
      this.tl.kill();
    }
    this.router.navigate(['/medicalcotton']);
  }
}
