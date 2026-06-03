import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ResenasService } from '../../../core/services/resenas.service';
import { Resena } from '../../../models/resena.model';

@Component({
  selector: 'app-form-resena',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="form-page">
      <div class="form-bg"></div>
      <div class="form-container animate-fade-in-up">
        <div class="form-card animate-scale-in">
          <div class="form-header">
            <div class="form-emoji">{{ editMode ? '✏️' : '📝' }}</div>
            <h2>{{ editMode ? 'Editar Reseña' : 'Nueva Reseña' }}</h2>
            <p>{{ editMode ? 'Modifica tu opinión sobre' : 'Comparte tu experiencia en' }} <strong>Asados el Ángel</strong></p>
          </div>

          <form (ngSubmit)="onSubmit()" #resenaForm="ngForm">
            <div class="form-group">
              <label>🔥 Calificación</label>
              <div class="star-selector">
                <span
                  *ngFor="let star of [1, 2, 3, 4, 5]"
                  class="star-select"
                  [class.active]="star <= calificacion"
                  (click)="setRating(star)"
                  (mouseenter)="hoverRating = star"
                  (mouseleave)="hoverRating = 0"
                >
                  <span class="star-icon" [class.animate]="star <= calificacion && star === lastClicked">&#9733;</span>
                </span>
                <span class="rating-label" *ngIf="calificacion > 0">
                  {{ ratingText }}
                </span>
              </div>
            </div>

            <div class="form-group">
              <label for="fechaVisita">📅 Fecha de Visita</label>
              <input
                type="date"
                id="fechaVisita"
                name="fechaVisita"
                [(ngModel)]="fechaVisita"
                required
                class="form-input"
              />
            </div>

            <div class="form-group">
              <label for="observaciones">💬 Observaciones</label>
              <textarea
                id="observaciones"
                name="observaciones"
                [(ngModel)]="observaciones"
                required
                maxlength="500"
                rows="5"
                placeholder="Cuéntanos sobre tu experiencia... ¿qué corte probaste? ¿cómo estuvo el servicio?"
                class="form-input"
              ></textarea>
              <div class="char-counter">
                <div class="char-bar">
                  <div class="char-fill" [style.width.%]="(observaciones.length / 500) * 100"></div>
                </div>
                <span class="char-count" [class.warning]="observaciones.length > 400">
                  {{ observaciones.length }}/500
                </span>
              </div>
            </div>

            <button type="submit" class="btn-submit" [disabled]="loading">
              <span *ngIf="loading" class="btn-spinner"></span>
              <span *ngIf="!loading">{{ editMode ? '✅ Actualizar Reseña' : '🌟 Publicar Reseña' }}</span>
              <span *ngIf="loading">{{ editMode ? 'Actualizando...' : 'Publicando...' }}</span>
            </button>

            <p class="form-error" *ngIf="error">
              ⚠️ {{ error }}
            </p>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .form-page {
        min-height: calc(100vh - 70px);
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        overflow: hidden;
        padding: 2rem;
      }
      .form-bg {
        position: absolute;
        inset: 0;
        background:
          radial-gradient(ellipse at 40% 30%, rgba(200, 169, 110, 0.06) 0%, transparent 50%),
          radial-gradient(ellipse at 60% 70%, rgba(165, 0, 68, 0.05) 0%, transparent 50%);
        pointer-events: none;
      }
      .form-container {
        width: 100%;
        max-width: 560px;
        position: relative;
        z-index: 1;
      }
      .form-card {
        background: var(--bg-card);
        border-radius: 16px;
        padding: 2.5rem;
        border: 1px solid var(--border);
        box-shadow: var(--shadow);
      }
      .form-header {
        text-align: center;
        margin-bottom: 2rem;
      }
      .form-emoji {
        font-size: 2.5rem;
        margin-bottom: 0.8rem;
      }
      .form-header h2 {
        font-family: 'Playfair Display', serif;
        color: var(--gold);
        font-size: 1.8rem;
        margin-bottom: 0.5rem;
      }
      .form-header p {
        color: var(--text-muted);
        font-size: 0.95rem;
      }
      .form-header p strong {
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
      .form-group textarea.form-input {
        resize: vertical;
        min-height: 130px;
        line-height: 1.5;
      }
      .star-selector {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 0.5rem 0;
        flex-wrap: wrap;
      }
      .star-select {
        font-size: 2.2rem;
        cursor: pointer;
        transition: all 0.2s ease;
        line-height: 1;
        position: relative;
      }
      .star-icon {
        color: #333;
        transition: all 0.2s ease;
      }
      .star-select:hover .star-icon {
        color: var(--gold);
        transform: scale(1.3);
      }
      .star-select.active .star-icon {
        color: var(--gold);
        text-shadow: 0 0 10px rgba(200, 169, 110, 0.5);
      }
      .star-select .star-icon.animate {
        animation: pop 0.3s ease;
      }
      @keyframes pop {
        0% { transform: scale(1); }
        50% { transform: scale(1.4); }
        100% { transform: scale(1); }
      }
      .rating-label {
        color: var(--gold);
        font-size: 0.85rem;
        margin-left: 0.5rem;
        font-weight: 500;
      }
      .char-counter {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        margin-top: 0.5rem;
      }
      .char-bar {
        flex: 1;
        height: 4px;
        background: var(--border);
        border-radius: 2px;
        overflow: hidden;
      }
      .char-fill {
        height: 100%;
        background: linear-gradient(90deg, var(--primary), var(--gold));
        border-radius: 2px;
        transition: width 0.3s ease;
      }
      .char-count {
        color: var(--text-muted);
        font-size: 0.8rem;
        white-space: nowrap;
        min-width: 45px;
        text-align: right;
      }
      .char-count.warning {
        color: #ff6b6b;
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
        margin-top: 0.5rem;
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
      .form-error {
        color: #ff6b6b;
        text-align: center;
        margin-top: 1rem;
        font-size: 0.9rem;
        padding: 0.75rem;
        background: rgba(255, 107, 107, 0.08);
        border-radius: 8px;
      }
    `,
  ],
})
export class FormResenaComponent implements OnInit {
  editMode = false;
  resenaId: string | null = null;
  calificacion = 5;
  hoverRating = 0;
  lastClicked = 0;
  fechaVisita = '';
  observaciones = '';
  loading = false;
  error = '';

  ratingTexts = ['', 'Pésimo', 'Regular', 'Bueno', 'Muy bueno', 'Excelente'];

  get ratingText(): string {
    const effective = this.hoverRating || this.calificacion;
    return this.ratingTexts[effective] || '';
  }

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private resenasService: ResenasService,
  ) {}

  ngOnInit(): void {
    this.resenaId = this.route.snapshot.paramMap.get('id');
    if (this.resenaId) {
      this.editMode = true;
      this.resenasService.getAll().subscribe({
        next: (resenas) => {
          const resena = resenas.find((r) => r._id === this.resenaId);
          if (resena) {
            this.calificacion = resena.calificacion;
            this.fechaVisita = resena.fechaVisita.substring(0, 10);
            this.observaciones = resena.observaciones;
          }
        },
      });
    }
  }

  setRating(star: number): void {
    this.calificacion = star;
    this.lastClicked = star;
    setTimeout(() => (this.lastClicked = 0), 300);
  }

  onSubmit(): void {
    if (!this.calificacion || !this.fechaVisita || !this.observaciones) return;

    this.loading = true;
    this.error = '';

    const data = {
      calificacion: this.calificacion,
      fechaVisita: this.fechaVisita,
      observaciones: this.observaciones,
    };

    const request = this.editMode && this.resenaId
      ? this.resenasService.update(this.resenaId, data)
      : this.resenasService.create(data);

    request.subscribe({
      next: () => {
        this.router.navigate(['/resenas']);
      },
      error: (err) => {
        this.error = err.error?.mensaje || 'Error al guardar la reseña';
        this.loading = false;
      },
    });
  }
}
