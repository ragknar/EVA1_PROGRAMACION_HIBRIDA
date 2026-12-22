import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonSelect,
  IonSelectOption,
} from '@ionic/angular/standalone';
import { CirculoComponent } from '../componentes/circulo/circulo.component';
import { TrianguloComponent } from '../componentes/triangulo/triangulo.component';

/**
 * Página principal (HomePage) configurada como componente Standalone.
 * Permite seleccionar la figura geométrica mediante ion-select y renderiza
 * dinámicamente el componente hijo correspondiente utilizando *ngIf.
 */
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonSelect,
    IonSelectOption,
    CirculoComponent,
    TrianguloComponent,
  ],
})
export class HomePage {
  // Almacena la opción elegida por el usuario en el selector ('circulo' | 'triangulo' | '')
  figuraSeleccionada: string = '';

  constructor() {}
}
