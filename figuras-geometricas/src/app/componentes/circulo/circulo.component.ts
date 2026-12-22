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
import { Circulo } from '../../modelo/figuras-geometricas';

/**
 * Componente Standalone encargado de solicitar el radio y calcular el perímetro de un círculo.
 */
@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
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
export class CirculoComponent {
  // Variable enlazada al campo de entrada del formulario (en centímetros)
  radio: number | null = null;

  // Almacena el resultado del perímetro calculado
  perimetro: number = 0;

  // Controla la visibilidad del mensaje de resultado mediante *ngIf
  mostrarResultado: boolean = false;

  // Mensaje de error de validación en caso de datos inválidos
  mensajeError: string = '';

  constructor() {}

  /**
   * Se ejecuta cada vez que el usuario modifica el valor del radio en el formulario,
   * ocultando resultados previos hasta que vuelva a presionar el botón.
   */
  onCambioValor(): void {
    this.mostrarResultado = false;
    this.mensajeError = '';
  }

  /**
   * Evento desencadenado al hacer clic en el botón "CALCULAR EL PERÍMETRO".
   * Valida el dato ingresado, instancia la clase Circulo y obtiene su perímetro.
   */
  calcularPerimetro(): void {
    if (this.radio === null || isNaN(this.radio) || this.radio <= 0) {
      this.mostrarResultado = false;
      this.mensajeError = 'Por favor, ingrese un radio válido mayor a 0 cm.';
      return;
    }

    this.mensajeError = '';
    const figuraCirculo = new Circulo(Number(this.radio));
    this.perimetro = figuraCirculo.calcularPerimetro();
    this.mostrarResultado = true;
  }
}
