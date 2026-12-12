import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent implements OnInit, OnDestroy {
  currentIndex = 0;

  // Array of images with titles for the gallery
  galleryImages = [
    { src: 'assets/cotton-products/gallery_cotton_wool_1791628193320.jpg', title: 'Absorbent Cotton Wool IP' },
    { src: 'assets/cotton-products/gallery_medical_earbuds_1791628207084.jpg', title: 'Sterile Medical Earbuds' },
    { src: 'assets/cotton-products/gallery_gauze_swabs_1791628221329.jpg', title: 'Surgical Gauze Swabs' },
    { src: 'assets/cotton-products/gallery_cotton_balls_1791628235697.jpg', title: 'Sterile Cotton Balls' },
    { src: 'assets/cotton-products/gallery_dental_rolls_1791628249725.jpg', title: 'Dental Isolation Rolls' },
    { src: 'assets/cotton-products/zigzag_pure_pleats_new.jpg', title: 'Zig-Zag Pure Pleats' }
  ];

  private interval: any;

  ngOnInit() {
    this.startAutoScroll(); // Start auto-scroll on initialization
  }

  ngOnDestroy() {
    this.stopAutoScroll(); // Clear interval when the component is destroyed
  }

  next() {
    if (this.currentIndex + 3 < this.galleryImages.length) {
      this.currentIndex += 1;
    }
  }

  prev() {
    if (this.currentIndex - 1 >= 0) {
      this.currentIndex -= 1;
    }
  }

  isNextDisabled() {
    return this.currentIndex + 3 >= this.galleryImages.length;
  }

  isPrevDisabled() {
    return this.currentIndex === 0;
  }

  isFirstCard(i: number) {
    return i === 0; // Check if the current card is the first in the visible set
  }

  startAutoScroll() {
    this.interval = setInterval(() => {
      if (!this.isNextDisabled()) {
        this.next();
      } else {
        this.currentIndex = 0; // Restart from the beginning when reaching the end
      }
    }, 3000); // Change images every 3 seconds
  }

  stopAutoScroll() {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }
}
