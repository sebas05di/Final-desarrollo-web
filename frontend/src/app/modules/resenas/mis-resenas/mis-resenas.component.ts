import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ResenasService } from '../../../core/services/resenas.service';
import { Resena } from '../../../models/resena.model';

@Component({
  selector: 'app-mis-resenas',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="resenas-page">
      <div class="page-header animate-fade-in-down">
        <div class="header-badge">⭐</div>
        <h1>Mis Reseñas</h1>
        <p>Administra tus reseñas en <strong>Asados el Ángel</strong></p>
      </div>

      @if (loading) {
        <div class="loading-spinner">
          <div class="spinner"></div>
          <p>Cargando tus reseñas...</p>
        </div>
      }

      @if (!loading && resenas.length > 0) {
        <div class="resenas-stats animate-fade-in">
          <div class="stat-card">
            <span class="stat-icon">📝</span>
            <span class="stat-value">{{ resenas.length }}</span>
            <span class="stat-label">Tus reseñas</span>
          </div>
          <div class="stat-card">
            <span class="stat-icon">⭐</span>
            <span class="stat-value">{{ promedio.toFixed(1) }}</span>
            <span class="stat-label">Tu promedio</span>
          </div>
          <div class="stat-card">
            <span class="stat-icon">🏆</span>
            <span class="stat-value">{{ topCount }}</span>
            <span class="stat-label">5 ★</span>
          </div>
        </div>
      }

      @if (!loading) {
        @if (resenas.length > 0) {
          <div class="resenas-grid">
            @for (resena of resenas; track resena._id; let i = $index) {
              <div
                class="resena-card animate-fade-in-up"
                [class.delay-1]="i % 5 === 0"
                [class.delay-2]="i % 5 === 1"
                [class.delay-3]="i % 5 === 2"
                [class.delay-4]="i % 5 === 3"
                [class.delay-5]="i % 5 === 4"
              >
                <div class="card-top-bar" [style.background]="getBarColor(resena.calificacion)"></div>
                <div class="resena-header">
                  <div class="restaurante-info">
                    <h3>🥩 {{ resena.nombreRestaurante }}</h3>
                    <div class="autor-info">
                      <span class="fecha-visita">📅 {{ resena.fechaVisita | date : 'longDate' : '' : 'es-CO' }}</span>
                    </div>
                  </div>
                  <div class="estrellas" [title]="resena.calificacion + ' de 5 estrellas'">
                    @for (star of [1,2,3,4,5]; track star) {
                      <span class="star" [class.filled]="star <= resena.calificacion">&#9733;</span>
                    }
                  </div>
                </div>

                <div class="card-divider"></div>

                <p class="observaciones">"{{ resena.observaciones }}"</p>

                <div class="resena-tags">
                  <span class="tag" [class.tag-excelente]="resena.calificacion >= 5"
                        [class.tag-bueno]="resena.calificacion === 4"
                        [class.tag-regular]="resena.calificacion <= 3">
                    {{ resena.calificacion >= 5 ? 'Excelente' : resena.calificacion === 4 ? 'Muy bueno' : 'Bueno' }}
                  </span>
                  <span class="tag tag-corte">🔥 Término medio</span>
                </div>

                <div class="resena-footer">
                  <span class="creado">Creada {{ resena.createdAt | date : 'shortDate' : '' : 'es-CO' }}</span>
                  <div class="acciones">
                    <button class="btn-editar" (click)="editar(resena._id)" title="Editar reseña">
                      ✏️ Editar
                    </button>
                    <button class="btn-eliminar" (click)="eliminar(resena._id)" title="Eliminar reseña">
                      🗑️ Eliminar
                    </button>
                  </div>
                </div>
              </div>
            }
          </div>
        } @else {
          <div class="empty-state animate-fade-in">
            <div class="empty-emoji">📭</div>
            <p>No has creado ninguna reseña todavía.</p>
            <span>¡Comparte tu experiencia en Asados el Ángel!</span>
            <button class="btn-empty" routerLink="/resenas/nueva">🌟 Crear primera reseña</button>
          </div>
        }
      }
    </div>
  `,
  styles: [
    `
      .resenas-page {
        padding: 2rem;
        max-width: 1100px;
        margin: 0 auto;
        min-height: calc(100vh - 70px);
      }
      .page-header {
        text-align: center;
        margin-bottom: 2.5rem;
      }
      .header-badge {
        font-size: 3rem;
        margin-bottom: 0.5rem;
        display: inline-block;
        animation: float 3s ease-in-out infinite;
      }
      .page-header h1 {
        font-family: 'Playfair Display', serif;
        color: var(--gold);
        font-size: 2.2rem;
        margin-bottom: 0.5rem;
      }
      .page-header p {
        color: var(--text-muted);
        font-size: 1.05rem;
      }
      .page-header p strong {
        color: var(--gold);
      }
      .resenas-stats {
        display: flex;
        justify-content: center;
        gap: 1rem;
        margin-bottom: 2.5rem;
        flex-wrap: wrap;
      }
      .stat-card {
        background: var(--bg-card);
        border: 1px solid var(--border);
        border-radius: 12px;
        padding: 1rem 1.5rem;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.2rem;
        min-width: 100px;
        transition: all var(--transition);
        position: relative;
        overflow: hidden;
      }
      .stat-card:hover {
        transform: translateY(-4px);
        box-shadow: var(--shadow);
        border-color: var(--gold);
      }
      .stat-icon { font-size: 1.3rem; }
      .stat-value {
        font-size: 1.6rem;
        font-weight: 700;
        color: var(--gold);
        font-family: 'Playfair Display', serif;
      }
      .stat-label {
        font-size: 0.75rem;
        color: var(--text-muted);
        text-transform: uppercase;
        letter-spacing: 1px;
      }
      .resenas-grid {
        display: grid;
        gap: 1.5rem;
        grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
      }
      .resena-card {
        background: var(--bg-card);
        border-radius: 12px;
        padding: 0;
        overflow: hidden;
        transition: all var(--transition);
        border: 1px solid var(--border);
        position: relative;
        opacity: 0;
      }
      .resena-card.animate-fade-in-up {
        animation: fadeInUp 0.5s ease forwards;
      }
      .resena-card:hover {
        transform: translateY(-8px);
        box-shadow: 0 16px 48px rgba(0, 0, 0, 0.5);
        border-color: rgba(200, 169, 110, 0.3);
        background: var(--bg-card-hover);
      }
      .card-top-bar {
        height: 4px;
        width: 100%;
      }
      .resena-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        padding: 1.5rem 1.5rem 0.5rem;
      }
      .restaurante-info h3 {
        color: var(--text);
        font-family: 'Playfair Display', serif;
        font-size: 1.15rem;
        margin: 0;
      }
      .autor-info {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-top: 0.3rem;
      }
      .fecha-visita {
        color: var(--text-muted);
        font-size: 0.82rem;
      }
      .estrellas {
        display: flex;
        gap: 2px;
        flex-shrink: 0;
      }
      .star {
        color: #333;
        font-size: 1.2rem;
        transition: all 0.2s;
      }
      .star.filled {
        color: var(--gold);
        text-shadow: 0 0 8px rgba(200, 169, 110, 0.4);
      }
      .resena-card:hover .star.filled {
        animation: pulse 1.5s ease-in-out infinite;
      }
      .card-divider {
        height: 1px;
        background: var(--border);
        margin: 0.8rem 1.5rem;
      }
      .observaciones {
        color: var(--text-light);
        line-height: 1.7;
        padding: 0 1.5rem;
        font-size: 0.92rem;
        font-style: italic;
        position: relative;
      }
      .observaciones::before {
        content: '"';
        position: absolute;
        left: 0.6rem;
        top: -0.3rem;
        font-size: 2rem;
        color: var(--gold);
        opacity: 0.2;
        font-family: 'Playfair Display', serif;
        line-height: 1;
      }
      .resena-tags {
        display: flex;
        gap: 0.5rem;
        padding: 0.8rem 1.5rem 0;
        flex-wrap: wrap;
      }
      .tag {
        font-size: 0.7rem;
        padding: 0.25rem 0.7rem;
        border-radius: 20px;
        font-weight: 500;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.08);
        color: var(--text-muted);
      }
      .tag-excelente {
        background: rgba(200, 169, 110, 0.12);
        border-color: rgba(200, 169, 110, 0.25);
        color: var(--gold);
      }
      .tag-bueno {
        background: rgba(0, 77, 152, 0.12);
        border-color: rgba(0, 77, 152, 0.25);
        color: var(--secondary-hover);
      }
      .tag-regular {
        background: rgba(165, 0, 68, 0.12);
        border-color: rgba(165, 0, 68, 0.25);
        color: var(--primary-hover);
      }
      .tag-corte {
        background: rgba(200, 169, 110, 0.06);
        border-color: rgba(200, 169, 110, 0.12);
      }
      .resena-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1rem 1.5rem 1.2rem;
        border-top: 1px solid var(--border);
        margin-top: 1rem;
      }
      .creado {
        color: #666;
        font-size: 0.82rem;
      }
      .acciones {
        display: flex;
        gap: 0.5rem;
      }
      .btn-editar, .btn-eliminar {
        padding: 0.4rem 0.9rem;
        border: none;
        border-radius: 6px;
        cursor: pointer;
        font-size: 0.8rem;
        font-family: 'Lato', sans-serif;
        transition: all var(--transition);
      }
      .btn-editar {
        background: rgba(0, 77, 152, 0.2);
        color: var(--secondary-hover);
        border: 1px solid rgba(0, 77, 152, 0.3);
      }
      .btn-editar:hover {
        background: var(--secondary);
        color: var(--text);
        transform: scale(1.05);
      }
      .btn-eliminar {
        background: rgba(165, 0, 68, 0.2);
        color: var(--primary-hover);
        border: 1px solid rgba(165, 0, 68, 0.3);
      }
      .btn-eliminar:hover {
        background: var(--primary);
        color: var(--text);
        transform: scale(1.05);
      }
      .empty-state {
        text-align: center;
        padding: 5rem 2rem;
        color: var(--text-muted);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.8rem;
      }
      .empty-emoji {
        font-size: 4rem;
        margin-bottom: 0.5rem;
        animation: float 3s ease-in-out infinite;
      }
      .empty-state p {
        font-size: 1.3rem;
        color: var(--text);
      }
      .btn-empty {
        margin-top: 0.5rem;
        padding: 0.8rem 2rem;
        background: linear-gradient(135deg, var(--primary), var(--primary-hover));
        color: var(--text);
        border: none;
        border-radius: 10px;
        font-size: 1rem;
        font-weight: 600;
        cursor: pointer;
        transition: all var(--transition);
        font-family: 'Lato', sans-serif;
      }
      .btn-empty:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(165, 0, 68, 0.35);
      }
      @media (max-width: 768px) {
        .resenas-page { padding: 1rem; }
        .resenas-grid { grid-template-columns: 1fr; }
        .resenas-stats { gap: 0.6rem; }
        .stat-card { padding: 0.7rem 1rem; min-width: 70px; }
        .stat-value { font-size: 1.3rem; }
      }
    `,
  ],
})
export class MisResenasComponent implements OnInit {
  resenas: Resena[] = [];
  loading = true;

  get promedio(): number {
    if (this.resenas.length === 0) return 0;
    const sum = this.resenas.reduce((acc, r) => acc + r.calificacion, 0);
    return sum / this.resenas.length;
  }

  get topCount(): number {
    return this.resenas.filter((r) => r.calificacion === 5).length;
  }

  constructor(
    private resenasService: ResenasService,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.resenasService.getMias().subscribe({
      next: (data) => {
        this.resenas = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        console.error('Error al cargar reseñas');
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }

  getBarColor(cal: number): string {
    if (cal >= 5) return 'linear-gradient(90deg, var(--gold), #FFD700)';
    if (cal >= 4) return 'linear-gradient(90deg, var(--gold), var(--secondary-hover))';
    if (cal >= 3) return 'linear-gradient(90deg, var(--secondary), var(--secondary-hover))';
    return 'linear-gradient(90deg, var(--primary), #ff6b6b)';
  }

  editar(id: string): void {
    this.router.navigate(['/resenas/editar', id]);
  }

  eliminar(id: string): void {
    if (confirm('¿Estás seguro de eliminar esta reseña?')) {
      this.resenasService.delete(id).subscribe({
        next: () => {
          this.resenas = this.resenas.filter((r) => r._id !== id);
          this.cdr.detectChanges();
        },
        error: (err) => alert(err.error?.mensaje || 'Error al eliminar'),
      });
    }
  }
}
