import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main>
      <router-outlet></router-outlet>
    </main>
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-brand">
          <span class="footer-logo">🥩 Asados el Ángel</span>
          <p>Cortes premium · Envigado, Antioquia</p>
        </div>
        <div class="footer-divider"></div>
        <div class="footer-bottom">
          <span>&copy; 2026 Asados el Ángel — Todos los derechos reservados</span>
          <span class="footer-heart">Hecho con ❤️ para los amantes de la carne</span>
        </div>
      </div>
    </footer>
  `,
  styles: [
    `
      main {
        min-height: calc(100vh - 70px);
      }
      .footer {
        background: linear-gradient(180deg, var(--bg-dark), #050510);
        border-top: 1px solid var(--border);
        padding: 2rem;
        margin-top: 3rem;
      }
      .footer-content {
        max-width: 1100px;
        margin: 0 auto;
        text-align: center;
      }
      .footer-brand {
        margin-bottom: 1rem;
      }
      .footer-logo {
        font-family: 'Playfair Display', serif;
        font-size: 1.2rem;
        color: var(--gold);
        font-weight: 700;
      }
      .footer-brand p {
        color: var(--text-muted);
        font-size: 0.85rem;
        margin-top: 0.3rem;
      }
      .footer-divider {
        height: 1px;
        background: var(--border);
        margin: 1rem 0;
      }
      .footer-bottom {
        display: flex;
        flex-direction: column;
        gap: 0.3rem;
        color: #555;
        font-size: 0.8rem;
      }
      .footer-heart {
        color: var(--text-muted);
      }
    `,
  ],
})
export class App {}
