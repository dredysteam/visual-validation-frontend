import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Baseline {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
}

@Injectable({
  providedIn: 'root',
})
export class BaselineService {
  private apiUrl = 'http://localhost:3000/api/baselines'; // Cambia por la URL real de tu backend

  constructor(private http: HttpClient) {}

  // Subir un nuevo baseline
  uploadBaseline(name: string, file: File): Observable<any> {
    const formData = new FormData();
    formData.append('name', name);
    formData.append('file', file);

    return this.http.post(this.apiUrl, formData);
  }

  // Listar baselines existentes
  getBaselines(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
