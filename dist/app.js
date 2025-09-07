"use strict";
class Persona {
    constructor(fechaNacimientoStr) {
        this.fechaNacimiento = new Date(fechaNacimientoStr);
    }
    calcularEdad() {
        const hoy = new Date();
        let edad = hoy.getFullYear() - this.fechaNacimiento.getFullYear();
        const mesActual = hoy.getMonth();
        const diaActual = hoy.getDate();
        const mesNacimiento = this.fechaNacimiento.getMonth();
        const diaNacimiento = this.fechaNacimiento.getDate();
        if (mesActual < mesNacimiento ||
            (mesActual === mesNacimiento && diaActual < diaNacimiento)) {
            edad--;
        }
        return edad;
    }
}
const persona = new Persona("2020-06-15");
console.log(`La edad es: ${persona.calcularEdad()} años`);
