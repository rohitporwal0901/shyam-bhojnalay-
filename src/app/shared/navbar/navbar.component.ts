import { Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <nav class="navbar" [class.scrolled]="isScrolled()" [class.menu-open]="menuOpen()">
      <div class="container nav-container">

        <!-- Logo with Mor Pankh -->
        <a routerLink="/" class="logo">
          <div class="logo-icon">
            <span class="mor-pankh">🦚</span>
            <div class="logo-glow"></div>
          </div>
          <div class="logo-text">
            <span class="logo-name">श्याम भोजनालय</span>
            <span class="logo-sub">🌿 मंदसौर, म.प्र. • शाकाहारी</span>
          </div>
        </a>

        <!-- Desktop Nav -->
        <ul class="nav-links" [class.open]="menuOpen()">
          <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" (click)="closeMenu()">होम</a></li>
          <li><a routerLink="/menu" routerLinkActive="active" (click)="closeMenu()">मेन्यू</a></li>
          <li><a routerLink="/gallery" routerLinkActive="active" (click)="closeMenu()">गैलरी</a></li>
          <li><a routerLink="/about" routerLinkActive="active" (click)="closeMenu()">हमारी कहानी</a></li>
          <li><a routerLink="/contact" routerLinkActive="active" (click)="closeMenu()">संपर्क</a></li>
          <li class="book-btn">
            <a routerLink="/booking" class="btn-book" (click)="closeMenu()">टेबल बुक करें</a>
          </li>
        </ul>

        <!-- Hamburger -->
        <button class="hamburger" (click)="toggleMenu()" [class.open]="menuOpen()">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>

    <!-- Mobile Overlay -->
    <div class="nav-overlay" [class.active]="menuOpen()" (click)="closeMenu()"></div>
  `,
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  isScrolled = signal(false);
  menuOpen = signal(false);

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled.set(window.scrollY > 50);
  }

  toggleMenu() {
    this.menuOpen.update(v => !v);
  }

  closeMenu() {
    this.menuOpen.set(false);
  }
}
