import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonImg,
  IonItem,
  IonInput,
  IonButton,
  IonText,
} from '@ionic/angular/standalone';
import { TrianguloEscaleno } from '../../modelo/figuras-geometricas';

/**
 * Componente Standalone encargado de solicitar los tres lados de un triángulo escaleno
 * y calcular su perímetro.
 */
@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonImg,
    IonItem,
    IonInput,
    IonButton,
    IonText,
  ],
})
export class TrianguloComponent {
  // Variables enlazadas a los campos del formulario (en centímetros)
  ladoA: number | null = null;
  ladoB: number | null = null;
  ladoC: number | null = null;

  // Almacena el resultado del perímetro calculado
  perimetro: number = 0;

  // Controla la visibilidad del resultado mediante *ngIf
  mostrarResultado: boolean = false;

  // Mensaje de error de validación
  mensajeError: string = '';

  constructor() {}

  /**
   * Oculta el resultado anterior si el usuario modifica cualquiera de los lados.
   */
  onCambioValor(): void {
    this.mostrarResultado = false;
    this.mensajeError = '';
  }

  /**
   * Evento desencadenado al hacer clic en el botón "CALCULAR EL PERÍMETRO".
   * Valida los tres lados, instancia TrianguloEscaleno y calcula su perímetro.
   */
  calcularPerimetro(): void {
    if (
      this.ladoA === null || isNaN(this.ladoA) || this.ladoA <= 0 ||
      this.ladoB === null || isNaN(this.ladoB) || this.ladoB <= 0 ||
      this.ladoC === null || isNaN(this.ladoC) || this.ladoC <= 0
    ) {
      this.mostrarResultado = false;
      this.mensajeError = 'Por favor, ingrese valores válidos mayores a 0 cm para los tres lados.';
      return;
    }

    this.mensajeError = '';
    const figuraTriangulo = new TrianguloEscaleno(
      Number(this.ladoA),
      Number(this.ladoB),
      Number(this.ladoC)
    );
    this.perimetro = figuraTriangulo.calcularPerimetro();
    this.mostrarResultado = true;
  }
}
