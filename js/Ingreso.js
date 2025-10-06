
// Clase Ingreso que extiende de Dato
class Ingreso extends Dato {
    // Variable estática para llevar el contador de IDs
    static contadorIngresos = 0;

    // Constructor recibe descripción y valor
    constructor(descripcion, valor) {
        super(descripcion, valor);            // Llamada al constructor de la clase padre
        this._id = ++Ingreso.contadorIngresos; // Asignamos un ID único usando preincremento
    }

    // Getter para id
    get id() {
        return this._id;
    }

}

