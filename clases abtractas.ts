// EJERCICIO 1: ANIMALES
abstract class Animal {
  abstract hacerSonido(): void;
}

class Perro extends Animal {
  hacerSonido(): void {
    console.log("Perro: Guau");
  }
}

class Gato extends Animal {
  hacerSonido(): void {
    console.log("Gato: Miau");
  }
}

class Vaca extends Animal {
  hacerSonido(): void {
    console.log("Vaca: Muuu");
  }
}

const animales: Animal[] = [new Perro(), new Gato(), new Vaca()];
animales.forEach(a => a.hacerSonido());


// EJERCICIO 2: VEHÍCULOS
abstract class Vehiculo {
  abstract mover(): void;
}

class Carro extends Vehiculo {
  mover(): void {
    console.log("Carro: se mueve por carretera");
  }
}

class Bicicleta extends Vehiculo {
  mover(): void {
    console.log("Bicicleta: se mueve pedaleando");
  }
}

class Motocicleta extends Vehiculo {
  mover(): void {
    console.log("Motocicleta: se mueve rápidamente");
  }
}

const vehiculos: Vehiculo[] = [new Carro(), new Bicicleta(), new Motocicleta()];
vehiculos.forEach(v => v.mover());


// EJERCICIO 3: FIGURAS
abstract class Figura {
  abstract calcularArea(): number;
  abstract calcularPerimetro(): number;
}

class Cuadrado extends Figura {
  constructor(private lado: number) { super(); }

  calcularArea(): number {
    return this.lado * this.lado;
  }

  calcularPerimetro(): number {
    return this.lado * 4;
  }
}

class Rectangulo extends Figura {
  constructor(private base: number, private altura: number) { super(); }

  calcularArea(): number {
    return this.base * this.altura;
  }

  calcularPerimetro(): number {
    return 2 * (this.base + this.altura);
  }
}

class Circulo extends Figura {
  constructor(private radio: number) { super(); }

  calcularArea(): number {
    return Math.PI * this.radio * this.radio;
  }

  calcularPerimetro(): number {
    return 2 * Math.PI * this.radio;
  }
}

const figuras: Figura[] = [
  new Cuadrado(5),
  new Rectangulo(4, 6),
  new Circulo(3)
];

figuras.forEach(f => {
  console.log("Área:", f.calcularArea());
  console.log("Perímetro:", f.calcularPerimetro());
});


// EJERCICIO 4: EMPLEADOS
abstract class Empleado {
  abstract calcularSalario(): number;
}

class EmpleadoPorHoras extends Empleado {
  constructor(private horas: number, private pagoHora: number) { super(); }

  calcularSalario(): number {
    return this.horas * this.pagoHora;
  }
}

class EmpleadoFijo extends Empleado {
  constructor(private salario: number) { super(); }

  calcularSalario(): number {
    return this.salario;
  }
}

class EmpleadoComision extends Empleado {
  constructor(private ventas: number, private porcentaje: number) { super(); }

  calcularSalario(): number {
    return this.ventas * this.porcentaje;
  }
}

const empleados: Empleado[] = [
  new EmpleadoPorHoras(40, 5),
  new EmpleadoFijo(300),
  new EmpleadoComision(1000, 0.1)
];

empleados.forEach(e => {
  console.log("Salario:", e.calcularSalario());
});


// EJERCICIO 5: PAGOS
abstract class Pago {
  abstract procesarPago(): void;
}

class PagoEfectivo extends Pago {
  procesarPago(): void {
    console.log("Pago en efectivo");
  }
}

class PagoTarjeta extends Pago {
  procesarPago(): void {
    console.log("Pago con tarjeta");
  }
}

class Transferencia extends Pago {
  procesarPago(): void {
    console.log("Pago por transferencia bancaria");
  }
}

const pagos: Pago[] = [
  new PagoEfectivo(),
  new PagoTarjeta(),
  new Transferencia()
];

pagos.forEach(p => p.procesarPago());


// EJERCICIO 6: NOTIFICACIONES
abstract class Notificacion {
  abstract enviar(): void;
}

class Email extends Notificacion {
  enviar(): void {
    console.log("Enviando Email");
  }
}

class SMS extends Notificacion {
  enviar(): void {
    console.log("Enviando SMS");
  }
}

class WhatsApp extends Notificacion {
  enviar(): void {
    console.log("Enviando WhatsApp");
  }
}

const notificaciones: Notificacion[] = [
  new Email(),
  new SMS(),
  new WhatsApp()
];

notificaciones.forEach(n => n.enviar());


// EJERCICIO 7: TRANSPORTE
abstract class Transporte {
  abstract calcularCosto(): number;
}

class Taxi extends Transporte {
  constructor(private distancia: number) { super(); }

  calcularCosto(): number {
    return this.distancia * 1.5;
  }
}

class Autobus extends Transporte {
  constructor(private distancia: number) { super(); }

  calcularCosto(): number {
    return this.distancia * 0.5;
  }
}

class Uber extends Transporte {
  constructor(private distancia: number) { super(); }

  calcularCosto(): number {
    return this.distancia * 2;
  }
}

const transportes: Transporte[] = [
  new Taxi(10),
  new Autobus(10),
  new Uber(10)
];

transportes.forEach(t => {
  console.log("Costo:", t.calcularCosto());
});


// EJERCICIO 8: TIENDA
abstract class Producto {
  constructor(protected precio: number) {}

  abstract calcularPrecioFinal(): number;
  abstract mostrarInformacion(): void;
}

class Electronico extends Producto {
  calcularPrecioFinal(): number {
    return this.precio * 1.13;
  }

  mostrarInformacion(): void {
    console.log("Electrónico");
  }
}

class Ropa extends Producto {
  calcularPrecioFinal(): number {
    return this.precio * 0.9;
  }

  mostrarInformacion(): void {
    console.log("Ropa");
  }
}

class Alimento extends Producto {
  calcularPrecioFinal(): number {
    return this.precio * 1.05;
  }

  mostrarInformacion(): void {
    console.log("Alimento");
  }
}

const productos: Producto[] = [
  new Electronico(100),
  new Ropa(50),
  new Alimento(20)
];

productos.forEach(p => {
  p.mostrarInformacion();
  console.log("Precio final:", p.calcularPrecioFinal());
});
