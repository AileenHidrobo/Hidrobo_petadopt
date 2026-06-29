import { Component } from '@angular/core';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

import { AdopcionService } from '../../services/adopcion';

@Component({
  selector: 'app-factura',
  imports: [],
  templateUrl: './factura.html',
  styleUrl: './factura.css'
})
export class Factura {

  fecha = new Date().toLocaleDateString();

  constructor(public servicio: AdopcionService) {}

  generarPDF() {
    const DATA: any = document.getElementById('factura');

    html2canvas(DATA).then(canvas => {
      const img = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');

      pdf.addImage(img, 'PNG', 10, 10, 190, 120);
      pdf.save('Certificado_Hidrobo.pdf');
    });
  }
}