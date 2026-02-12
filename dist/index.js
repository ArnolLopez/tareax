"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ClienteGym {
    constructor(nombre, pesoKg, alturaM) {
        this.nombre = nombre;
        this.pesoKg = pesoKg;
        this.alturaM = alturaM;
    }
    calcularIMC() {
        return this.pesoKg / (this.alturaM * this.alturaM);
    }
    mostrarResultadoIMC() {
        const imc = this.calcularIMC();
        console.log(`[GYM] Cliente: ${this.nombre} | Peso: ${this.pesoKg}kg | Altura: ${this.alturaM}m | IMC: ${imc}`);
    }
}
const c1 = new ClienteGym("Carlos", 78, 1.75);
const c2 = new ClienteGym("Ana", 60, 1.62);
c1.mostrarResultadoIMC();
c2.mostrarResultadoIMC();
class ConversorTemperatura {
    constructor() { }
    fahrenheitACelsius(f) {
        return (f - 32) * (5 / 9);
    }
    celsiusAFahrenheit(c) {
        return (c * (9 / 5)) + 32;
    }
    kelvinAFahrenheit(k) {
        const c = k - 273.15;
        return this.celsiusAFahrenheit(c);
    }
    kelvinACelsius(k) {
        return k - 273.15;
    }
    mostrarConversionesEjemplo() {
        const f = 86;
        const c = 30;
        const k = 300;
        console.log(`[TEMP] ${f}°F -> ${this.fahrenheitACelsius(f)}°C`);
        console.log(`[TEMP] ${c}°C -> ${this.celsiusAFahrenheit(c)}°F`);
        console.log(`[TEMP] ${k}K  -> ${this.kelvinAFahrenheit(k)}°F`);
        console.log(`[TEMP] ${k}K  -> ${this.kelvinACelsius(k)}°C`);
    }
}
const conv = new ConversorTemperatura();
conv.mostrarConversionesEjemplo();
class SancionEstudiantil {
    constructor(nombreEstudiante) {
        this.nombreEstudiante = nombreEstudiante;
    }
    calcularMulta(infraccion) {
        // Usamos strings directos para cumplir “solo clase/constructor/método/objeto”
        if (infraccion === "Llegada tardía")
            return 1;
        if (infraccion === "Caminar por los pasillos en horas de clase")
            return 3;
        if (infraccion === "No andar vestimenta apropiada")
            return 5;
        if (infraccion === "No hacer uso adecuado de las instalaciones")
            return 10;
        return 0; // infracción no reconocida
    }
    registrarInfraccion(infraccion) {
        const total = this.calcularMulta(infraccion);
        if (total === 0) {
            console.log(`[SANCION] Estudiante: ${this.nombreEstudiante} | Infracción no reconocida: "${infraccion}"`);
            return;
        }
        console.log(`[SANCION] Estudiante: ${this.nombreEstudiante} | Infracción: ${infraccion} | Total a cancelar: $${total}`);
    }
}
const est1 = new SancionEstudiantil("María López");
est1.registrarInfraccion("Caminar por los pasillos en horas de clase");
const est2 = new SancionEstudiantil("José Pérez");
est2.registrarInfraccion("No hacer uso adecuado de las instalaciones");
//# sourceMappingURL=index.js.map