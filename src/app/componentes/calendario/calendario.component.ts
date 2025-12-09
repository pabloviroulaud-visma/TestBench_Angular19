import { Component, Input, signal, computed } from '@angular/core';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface DiaEstado {
  date: string;  
  class?: string;
}
@Component({
  selector: 'app-calendario',
  standalone: false,
  templateUrl: './calendario.component.html',
  styleUrl: './calendario.component.scss'
})
export class CalendarioComponent {

  @Input() diasMarcados: DiaEstado[] = [
    // Feriado (1 día)
  { date: '2025-12-08', class: 'feriado' },

  // Ausencia (1 día)
  { date: '2025-12-25', class: 'ausencia' },

  // Vacaciones (3 días seguidos)
  { date: '2025-12-10', class: 'vaca' },
  { date: '2025-12-11', class: 'vaca' },
  { date: '2025-12-12', class: 'vaca' }
  ];

  diasSemana = ['L','M','M','J','V','S','D'];

  meses = [
    { label: 'Enero', value: 0 }, { label: 'Febrero', value: 1 },
    { label: 'Marzo', value: 2 }, { label: 'Abril', value: 3 },
    { label: 'Mayo', value: 4 }, { label: 'Junio', value: 5 },
    { label: 'Julio', value: 6 }, { label: 'Agosto', value: 7 },
    { label: 'Septiembre', value: 8 }, { label: 'Octubre', value: 9 },
    { label: 'Noviembre', value: 10 }, { label: 'Diciembre', value: 11 }
  ];

  anios = Array.from({ length: 6 }, (_, i) => 2023 + i);

  hoy = new Date();
  mesActual = this.hoy.getMonth();
  anioActual = this.hoy.getFullYear();

  diasMes: any[] = [];

  ngOnInit() {
    this.generate();
  }

  refresh() {
    this.generate();
  }

  generate() {
    const year = this.anioActual;
    const month = this.mesActual;

    const inicio = new Date(year, month, 1);
    const fin = new Date(year, month + 1, 0);

    this.diasMes = [];

    // Primer día (Lunes) → mover columnas
    const offset = (inicio.getDay() + 6) % 7;
    for (let i = 0; i < offset; i++) this.diasMes.push({ numero: '', estado: {} });

    for (let d = 1; d <= fin.getDate(); d++) {
      const fecha = new Date(year, month, d);
      const iso = fecha.toISOString().split('T')[0];

      const estado = this.diasMarcados.find(x => x.date === iso) ?? {};

      this.diasMes.push({ numero: d, fechaISO: iso, estado });
    }
  }

  mesAnterior() {
    if (this.mesActual === 0) {
      this.mesActual = 11;
      this.anioActual--;
    } else {
      this.mesActual--;
    }
    this.generate();
  }

  mesSiguiente() {
    if (this.mesActual === 11) {
      this.mesActual = 0;
      this.anioActual++;
    } else {
      this.mesActual++;
    }
    this.generate();
  }
}