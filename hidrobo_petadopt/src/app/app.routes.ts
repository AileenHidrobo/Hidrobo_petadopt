import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Historial } from './pages/historial/historial';
import { Mascotas } from './pages/mascotas/mascotas';
import { Adopcion } from './pages/adopcion/adopcion';
import { Factura } from './pages/factura/factura';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'historial', component: Historial },
  { path: 'mascotas', component: Mascotas },
  { path: 'adopcion', component: Adopcion },
  { path: 'factura', component: Factura },
  { path: '**', redirectTo: '' }
];