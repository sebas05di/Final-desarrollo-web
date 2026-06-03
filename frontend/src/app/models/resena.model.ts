import { User } from './user.model';

export interface Resena {
  _id: string;
  nombreRestaurante: string;
  calificacion: number;
  fechaVisita: string;
  observaciones: string;
  usuario: User;
  createdAt: string;
}

export interface CreateResenaDto {
  calificacion: number;
  fechaVisita: string;
  observaciones: string;
}
