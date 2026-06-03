import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-bg"></div>
      <div class="auth-container animate-fade-in">
        <div class="auth-card animate-scale-in">
          <div class="auth-header">
            <div class="auth-emoji animate-float">✨</div>
            <h2>Crear Cuenta</h2>
            <p>Únete a la comunidad de <strong>Asados el Ángel</strong></p>
          </div>

          <form (ngSubmit)="onSubmit()" #registerForm="ngForm">
            <div class="form-group">
              <label for="nombre">
                <span class="label-icon">👤</span> Nombre
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                [(ngModel)]="nombre"
                required
                placeholder="Tu nombre"
                class="form-input"
              />
            </div>

            <div class="form-group">
              <label for="email">
                <span class="label-icon">📧</span> Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                [(ngModel)]="email"
                required
                placeholder="tu@email.com"
                class="form-input"
              />
            </div>

            <div class="form-group">
              <label for="password">
                <span class="label-icon">🔒</span> Contraseña
              </label>
              <input
                type="password"
                id="password"
                name="password"
                [(ngModel)]="password"
                required
                minlength="8"
                placeholder="Mínimo 8 caracteres"
                class="form-input"
              />
            </div>

            <button type="submit" class="btn-submit" [disabled]="loading">
              <span *ngIf="loading" class="btn-spinner"></span>
              <span *ngIf="!loading">🎉 Crear Cuenta</span>
              <span *ngIf="loading">Creando cuenta...</span>
            </button>

            <p class="auth-error" *ngIf="error">
              ⚠️ {{ error }}
            </p>

            <p class="auth-link">
              ¿Ya tienes cuenta?
              <a routerLink="/login">Inicia sesión aquí 🔑</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .auth-page {
        min-height: calc(100vh - 70px);
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        overflow: hidden;
      }
      .auth-bg {
        position: absolute;
        inset: 0;
        background:
          radial-gradient(ellipse at 70% 30%, rgba(165, 0, 68, 0.08) 0%, transparent 60%),
          radial-gradient(ellipse at 30% 60%, rgba(200, 169, 110, 0.05) 0%, transparent 50%),
          radial-gradient(ellipse at 50% 20%, rgba(0, 77, 152, 0.06) 0%, transparent 40%);
        pointer-events: none;
      }
      .auth-container {
        width: 100%;
        max-width: 440px;
        padding: 2rem;
        position: relative;
        z-index: 1;
      }
      .auth-card {
        background: var(--bg-card);
        border-radius: 16px;
        padding: 2.5rem;
        border: 1px solid var(--border);
        box-shadow: var(--shadow);
      }
      .auth-header {
        text-align: center;
        margin-bottom: 2rem;
      }
      .auth-emoji {
        font-size: 3rem;
        margin-bottom: 1rem;
        display: inline-block;
      }
      .auth-header h2 {
        font-family: 'Playfair Display', serif;
        color: var(--gold);
        font-size: 1.8rem;
        margin-bottom: 0.5rem;
      }
      .auth-header p {
        color: var(--text-muted);
        font-size: 0.95rem;
      }
      .auth-header p strong {
        color: var(--gold);
      }
      .form-group {
        margin-bottom: 1.5rem;
      }
      .form-group label {
        display: flex;
        align-items: center;
        gap: 0.4rem;
        color: var(--gold);
        margin-bottom: 0.5rem;
        font-weight: 500;
        font-size: 0.9rem;
      }
      .label-icon {
        font-size: 0.9rem;
      }
      .form-input {
        width: 100%;
        padding: 0.85rem 1rem;
        background: rgba(13, 13, 13, 0.6);
        border: 1px solid var(--border);
        border-radius: 10px;
        color: var(--text);
        font-family: 'Lato', sans-serif;
        font-size: 1rem;
        box-sizing: border-box;
        transition: all var(--transition);
      }
      .form-input:focus {
        outline: none;
        border-color: var(--secondary);
        box-shadow: 0 0 0 3px rgba(0, 77, 152, 0.15);
        background: rgba(13, 13, 13, 0.8);
      }
      .form-input::placeholder {
        color: #555;
      }
      .btn-submit {
        width: 100%;
        padding: 0.9rem;
        background: linear-gradient(135deg, var(--primary), var(--primary-hover));
        color: var(--text);
        border: none;
        border-radius: 10px;
        font-size: 1rem;
        font-weight: 600;
        cursor: pointer;
        transition: all var(--transition);
        font-family: 'Lato', sans-serif;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        position: relative;
        overflow: hidden;
      }
      .btn-submit:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(165, 0, 68, 0.35);
      }
      .btn-submit:active:not(:disabled) {
        transform: translateY(0);
      }
      .btn-submit:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      .btn-spinner {
        width: 18px;
        height: 18px;
        border: 2px solid rgba(255, 255, 255, 0.3);
        border-top-color: var(--text);
        border-radius: 50%;
        animation: spin 0.6s linear infinite;
      }
      .auth-error {
        color: #ff6b6b;
        text-align: center;
        margin-top: 1rem;
        font-size: 0.9rem;
        padding: 0.75rem;
        background: rgba(255, 107, 107, 0.08);
        border-radius: 8px;
      }
      .auth-link {
        text-align: center;
        margin-top: 1.5rem;
        color: var(--text-muted);
        font-size: 0.9rem;
      }
      .auth-link a {
        color: var(--gold);
        font-weight: 500;
      }
    `,
  ],
})
export class RegisterComponent {
  nombre = '';
  email = '';
  password = '';
  loading = false;
  error = '';

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  onSubmit(): void {
    if (!this.nombre || !this.email || !this.password) return;

    this.loading = true;
    this.error = '';

    this.authService.register(this.nombre, this.email, this.password).subscribe({
      next: () => {
        this.router.navigate(['/resenas']);
      },
      error: (err) => {
        this.error = err.error?.mensaje || 'Error al registrarse';
        this.loading = false;
      },
    });
  }
}
