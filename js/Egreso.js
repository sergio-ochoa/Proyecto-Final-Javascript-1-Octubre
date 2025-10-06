
// Clase Egreso que extiende de Dato
class Egreso extends Dato {
    // Variable estática para llevar el contador de IDs
    static contadorEgresos = 0;

    // Constructor recibe descripción y valor
    constructor(descripcion, valor) {
        super(descripcion, valor);            // Llamada al constructor de la clase padre
        this._id = ++Egreso.contadorEgresos; // Asignamos un ID único usando preincremento
    }

    // Getter para id
    get id() {
        return this._id;
    }

}

