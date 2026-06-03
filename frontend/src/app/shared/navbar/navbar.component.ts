import { Component, HostListener } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar" [class.scrolled]="scrolled">
      <div class="nav-container">
        <a routerLink="/" class="nav-logo">
          <span class="logo-icon">🥩</span>
          <span class="logo-text">Asados <span class="logo-highlight">el Ángel</span></span>
        </a>

        <button class="menu-toggle" (click)="menuOpen = !menuOpen" [class.open]="menuOpen">
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div class="nav-links-wrapper" [class.open]="menuOpen">
          <div class="nav-links" *ngIf="authService.isLoggedIn()">
            <a routerLink="/resenas" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" (click)="menuOpen = false">
              <span class="nav-icon">📝</span> Todas las Reseñas
            </a>
            <a routerLink="/resenas/mis-resenas" routerLinkActive="active" (click)="menuOpen = false">
              <span class="nav-icon">⭐</span> Mis Reseñas
            </a>
            <a routerLink="/resenas/nueva" routerLinkActive="active" (click)="menuOpen = false">
              <span class="nav-icon">➕</span> Nueva Reseña
            </a>
            <button class="btn-logout" (click)="logout()">
              <span class="nav-icon">🚪</span> Cerrar Sesión
            </button>
          </div>

          <div class="nav-links" *ngIf="!authService.isLoggedIn()">
            <a routerLink="/login" routerLinkActive="active" (click)="menuOpen = false">
              <span class="nav-icon">🔑</span> Iniciar Sesión
            </a>
            <a routerLink="/register" routerLinkActive="active" (click)="menuOpen = false">
              <span class="nav-icon">✨</span> Registrarse
            </a>
          </div>
        </div>
      </div>
    </nav>
  `,
  styles: [
    `
      .navbar {
        background: rgba(13, 13, 13, 0.95);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        padding: 0 2rem;
        height: 70px;
        display: flex;
        align-items: center;
        box-shadow: 0 1px 0 var(--border);
        position: sticky;
        top: 0;
        z-index: 1000;
        transition: all var(--transition);
      }
      .navbar.scrolled {
        background: rgba(13, 13, 13, 0.98);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
      }
      .nav-container {
        width: 100%;
        max-width: 1200px;
        margin: 0 auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .nav-logo {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        text-decoration: none;
        animation: fadeIn 0.6s ease;
      }
      .logo-icon {
        font-size: 1.8rem;
        animation: float 3s ease-in-out infinite;
        display: inline-block;
      }
      .logo-text {
        font-family: 'Playfair Display', serif;
        font-size: 1.4rem;
        font-weight: 700;
        color: var(--text);
      }
      .logo-highlight {
        color: var(--primary);
      }
      .menu-toggle {
        display: none;
        flex-direction: column;
        gap: 5px;
        background: none;
        border: none;
        cursor: pointer;
        padding: 5px;
        z-index: 1001;
      }
      .menu-toggle span {
        display: block;
        width: 24px;
        height: 2px;
        background: var(--text);
        border-radius: 2px;
        transition: all 0.3s ease;
      }
      .menu-toggle.open span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
      }
      .menu-toggle.open span:nth-child(2) {
        opacity: 0;
      }
      .menu-toggle.open span:nth-child(3) {
        transform: rotate(-45deg) translate(5px, -5px);
      }
      .nav-links-wrapper {
        display: flex;
        align-items: center;
      }
      .nav-links {
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }
      .nav-links a {
        color: var(--text-muted);
        text-decoration: none;
        font-family: 'Lato', sans-serif;
        font-size: 0.9rem;
        font-weight: 500;
        transition: all var(--transition);
        padding: 0.5rem 1rem;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 0.4rem;
        position: relative;
      }
      .nav-links a:hover {
        color: var(--text);
        background: rgba(255, 255, 255, 0.05);
        text-decoration: none;
      }
      .nav-links a.active {
        color: var(--gold);
        background: rgba(200, 169, 110, 0.08);
      }
      .nav-links a.active::after {
        content: '';
        position: absolute;
        bottom: 2px;
        left: 50%;
        transform: translateX(-50%);
        width: 30%;
        height: 2px;
        background: var(--gold);
        border-radius: 1px;
      }
      .nav-icon {
        font-size: 1rem;
      }
      .btn-logout {
        background: transparent;
        border: 1px solid var(--primary);
        color: var(--primary);
        padding: 0.5rem 1.2rem;
        border-radius: 8px;
        cursor: pointer;
        font-family: 'Lato', sans-serif;
        font-size: 0.9rem;
        font-weight: 500;
        transition: all var(--transition);
        display: flex;
        align-items: center;
        gap: 0.4rem;
      }
      .btn-logout:hover {
        background: var(--primary);
        color: var(--text);
      }
      @media (max-width: 768px) {
        .navbar {
          padding: 0 1rem;
        }
        .menu-toggle {
          display: flex;
        }
        .nav-links-wrapper {
          position: fixed;
          top: 0;
          right: -100%;
          width: 280px;
          height: 100vh;
          background: rgba(13, 13, 13, 0.98);
          backdrop-filter: blur(20px);
          flex-direction: column;
          justify-content: center;
          transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          border-left: 1px solid var(--border);
        }
        .nav-links-wrapper.open {
          right: 0;
        }
        .nav-links {
          flex-direction: column;
          gap: 0.3rem;
          padding: 2rem;
        }
        .nav-links a {
          font-size: 1.1rem;
          padding: 0.8rem 1.5rem;
          width: 100%;
        }
        .btn-logout {
          width: 100%;
          justify-content: center;
          margin-top: 1rem;
          padding: 0.8rem;
        }
      }
    `,
  ],
})
export class NavbarComponent {
  scrolled = false;
  menuOpen = false;

  constructor(
    public authService: AuthService,
    private router: Router,
  ) {}

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled = window.scrollY > 20;
  }

  logout(): void {
    this.menuOpen = false;
    this.authService.logout();
  }
}
