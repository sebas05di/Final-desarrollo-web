import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Resena, CreateResenaDto } from '../../models/resena.model';

@Injectable({
  providedIn: 'root',
})
export class ResenasService {
  private apiUrl = 'http://localhost:3000/api/resenas';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Resena[]> {
    return this.http.get<Resena[]>(this.apiUrl);
  }

  getMias(): Observable<Resena[]> {
    return this.http.get<Resena[]>(`${this.apiUrl}/mis-resenas`);
  }

  create(data: CreateResenaDto): Observable<Resena> {
    return this.http.post<Resena>(this.apiUrl, data);
  }

  update(id: string, data: Partial<CreateResenaDto>): Observable<Resena> {
    return this.http.put<Resena>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: string): Observable<{ mensaje: string }> {
    return this.http.delete<{ mensaje: string }>(`${this.apiUrl}/${id}`);
  }
}
