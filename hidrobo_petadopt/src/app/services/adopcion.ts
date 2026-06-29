import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Adopcion {
  id?: number;
  nombre: string;
  cedula: string;
  telefono: string;
  mascota: string;
  fecha?: Date;
  estado?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AdopcionService {

  private apiUrl = 'http://localhost:5289/api/adopciones';

  datos: Adopcion = {
    nombre: '',
    cedula: '',
    telefono: '',
    mascota: ''
  };

  constructor(private http: HttpClient) {}

  guardarAdopcion(adopcion: Adopcion): Observable<Adopcion> {
    return this.http.post<Adopcion>(this.apiUrl, adopcion);
  }

  listarAdopciones(): Observable<Adopcion[]> {
    return this.http.get<Adopcion[]>(this.apiUrl);
  }
}