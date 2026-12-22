/**
 * Jerarquía de clases para el cálculo de perímetros de figuras geométricas.
 * Implementada estrictamente según el diagrama UML del Taller 1 (Unidad I).
 */

/**
 * Clase abstracta base que define la estructura común de toda figura geométrica.
 * No puede ser instanciada directamente; obliga a las subclases a implementar calcularPerimetro().
 */
export abstract class FiguraGeometrica {
  private nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  /**
   * Obtiene el nombre descriptivo de la figura geométrica.
   */
  public getNombre(): string {
    return this.nombre;
  }

  /**
   * Método abstracto que cada subclase concreta debe implementar según su fórmula geométrica.
   */
  public abstract calcularPerimetro(): number;
}

/**
 * Clase concreta que representa un Círculo.
 * Hereda de FiguraGeometrica y calcula el perímetro mediante la fórmula: P = 2 * π * r
 */
export class Circulo extends FiguraGeometrica {
  private radio: number;

  constructor(radio: number) {
    super('Círculo');
    this.radio = radio;
  }

  /**
   * Calcula y retorna el perímetro (circunferencia) del círculo.
   */
  public override calcularPerimetro(): number {
    return 2 * Math.PI * this.radio;
  }
}

/**
 * Clase concreta que representa un Triángulo Escaleno (tres lados de distinta longitud).
 * Hereda de FiguraGeometrica y calcula el perímetro sumando sus tres lados: P = a + b + c
 */
export class TrianguloEscaleno extends FiguraGeometrica {
  protected ladoA: number;
  protected ladoB: number;
  protected ladoC: number;

  constructor(ladoA: number, ladoB: number, ladoC: number) {
    super('Triángulo Escaleno');
    this.ladoA = ladoA;
    this.ladoB = ladoB;
    this.ladoC = ladoC;
  }

  /**
   * Calcula y retorna el perímetro del triángulo sumando la longitud de sus tres lados.
   */
  public override calcularPerimetro(): number {
    return this.ladoA + this.ladoB + this.ladoC;
  }
}

/**
 * Clase concreta que representa un Triángulo Equilátero (tres lados iguales).
 * Hereda de TrianguloEscaleno reutilizando su lógica de cálculo mediante super(ladoA, ladoA, ladoA).
 */
export class TrianguloEquilatero extends TrianguloEscaleno {
  constructor(ladoA: number) {
    super(ladoA, ladoA, ladoA);
  }
}
