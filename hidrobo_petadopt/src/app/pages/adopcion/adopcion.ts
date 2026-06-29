import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AdopcionService } from '../../services/adopcion';

@Component({
  selector: 'app-adopcion',
  imports: [FormsModule],
  templateUrl: './adopcion.html',
  styleUrl: './adopcion.css'
})
export class Adopcion {

  nombre = '';
  cedula = '';
  telefono = '';
  mascota = '';

  constructor(
    private servicio: AdopcionService,
    private router: Router
  ) {}

  continuar() {

    if (
      this.nombre.trim() === '' ||
      this.cedula.trim() === '' ||
      this.telefono.trim() === '' ||
      this.mascota.trim() === ''
    ) {
      alert('Por favor, complete todos los campos.');
      return;
    }

    this.servicio.datos = {
      nombre: this.nombre,
      cedula: this.cedula,
      telefono: this.telefono,
      mascota: this.mascota
    };

    this.servicio.guardarAdopcion(this.servicio.datos)
      .subscribe({
        next: (respuesta) => {
          this.servicio.datos = respuesta;
          this.router.navigate(['/factura']);
        },
        error: (error) => {
          console.error(error);
          alert('No se pudo guardar la adopción en la base de datos.');
        }
      });
  }
}