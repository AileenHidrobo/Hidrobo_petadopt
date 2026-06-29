import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import jsPDF from 'jspdf';

import { Adopcion, AdopcionService } from '../../services/adopcion';

@Component({
  selector: 'app-historial',
  imports: [CommonModule],
  templateUrl: './historial.html',
  styleUrl: './historial.css'
})
export class Historial implements OnInit {

  adopciones: Adopcion[] = [];

  constructor(private servicio: AdopcionService) {}

  ngOnInit(): void {
    this.servicio.listarAdopciones()
      .subscribe({
        next: (data) => {
          this.adopciones = data;
        },
        error: (error) => {
          console.error(error);
          alert('No se pudo cargar el historial.');
        }
      });
  }

  descargarFactura(item: Adopcion) {
    const pdf = new jsPDF('p', 'mm', 'a4');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(20);
    pdf.text('HIDROBO PETADOPT', 105, 25, { align: 'center' });

    pdf.setFontSize(13);
    pdf.text('COMPROBANTE DE ADOPCIÓN', 105, 35, { align: 'center' });

    pdf.line(20, 42, 190, 42);

    pdf.setFontSize(11);
    pdf.text(`Código: ADP-2026-${String(item.id).padStart(4, '0')}`, 20, 55);
    pdf.text(`Fecha: ${new Date(item.fecha ?? '').toLocaleDateString()}`, 140, 55);

    pdf.line(20, 62, 190, 62);

    pdf.setFontSize(13);
    pdf.text('DATOS DEL ADOPTANTE', 20, 75);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(11);
    pdf.text(`Nombre: ${item.nombre}`, 20, 88);
    pdf.text(`Cédula: ${item.cedula}`, 20, 98);
    pdf.text(`Teléfono: ${item.telefono}`, 20, 108);

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(13);
    pdf.text('MASCOTA ADOPTADA', 20, 125);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(11);
    pdf.text(`Mascota: ${item.mascota}`, 20, 138);
    pdf.text(`Estado: ${item.estado ?? 'APROBADO'}`, 20, 148);
    pdf.text('Costo administrativo: $0.00', 20, 158);

    pdf.line(20, 170, 190, 170);

    pdf.setFontSize(11);
    pdf.text(
      'Gracias por brindar un hogar responsable a una mascota.',
      105,
      185,
      { align: 'center' }
    );

    pdf.text('_____________________________', 105, 215, { align: 'center' });
    pdf.setFont('helvetica', 'bold');
    pdf.text('HIDROBO PETADOPT', 105, 225, { align: 'center' });

    pdf.save(`Factura_Adopcion_${item.nombre}_${item.id}.pdf`);
  }
}