import { Component, OnInit, AfterViewInit, OnDestroy, ElementRef } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import gsap from 'gsap';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit, AfterViewInit, OnDestroy {
  currentRoute: string = '';
  private ctx: gsap.Context | null = null;

  constructor(private router: Router, private el: ElementRef) { }

  ngOnInit(): void {
    // Initialize the current route
    this.currentRoute = this.router.url;

    // Listen for route changes
    this.router.events.pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.currentRoute = this.router.url;
        this.closeOffcanvas();
        window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to the top
      });
  }

  ngAfterViewInit(): void {
    this.ctx = gsap.context(() => {
      gsap.from('.logo', {
        opacity: 0,
        x: -20,
        duration: 0.8,
        ease: 'power2.out',
        delay: 0.2
      });

      gsap.from('.nav-item', {
        opacity: 0,
        y: -15,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        delay: 0.3
      });
    }, this.el.nativeElement);
  }

  ngOnDestroy(): void {
    if (this.ctx) {
      this.ctx.revert();
    }
  }

  isActive(route: string): boolean {
    return this.currentRoute === route;
  }

  getImageSource(route: string): string {
    if (this.isActive(route)) {
      switch (route) {
        case '/medicalcotton':
          return 'assets/cotton-roll-active.png';
        case '/earbuds':
          return 'assets/cotton-earbud-active.png';
        case '/medical':
          return 'assets/cotton-surgical-active.png';
        case '/farms':
          return 'assets/cotton-farm-active.png';
        default:
          return 'assets/cotton-roll-active.png';
      }
    } else {
      switch (route) {
        case '/medicalcotton':
          return 'assets/cotton-roll.png';
        case '/earbuds':
          return 'assets/cotton-earbud.png';
        case '/medical':
          return 'assets/cotton-surgical.png';
        case '/farms':
          return 'assets/cotton-farm.png';
        default:
          return 'assets/cotton-roll.png';
      }
    }
  }

  closeOffcanvas(): void {
    const offcanvasElement = document.querySelector('.offcanvas.show');
    if (offcanvasElement) {
      // Close offcanvas menu
      (offcanvasElement as HTMLElement).classList.remove('show');
      document.body.classList.remove('offcanvas-backdrop');
      document.body.style.overflow = 'auto';
    }
  }
}
