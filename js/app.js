// Arreglos que manejarán los ingresos y egresos
const ingresos = [
    new Ingreso("Salario", 2200),
    new Ingreso("Venta auto", 1400)
];

const egresos = [
    new Egreso("Renta", 900),
    new Egreso("Ropa", 400)
];

// Función totalIngresos
const totalIngresos = () => {
    let totalIngresos = 0;
    for (let ingreso of ingresos) {
        totalIngresos += ingreso.valor;
    }
    return totalIngresos;
}

// Función totalEgresos
const totalEgresos = () => {
    let totalEgreso = 0;
    for (let egreso of egresos) {
        totalEgreso += egreso.valor;
    }
    return totalEgreso;
}

// Función para cargar el cabecero del presupuesto
const cargarCabecero = () => {
    const presupuesto = totalIngresos() - totalEgresos();
    const porcentajeEgreso = totalEgresos() / totalIngresos();

    document.getElementById('presupuesto').innerHTML = formatoMoneda(presupuesto);
    document.getElementById('porcentaje').innerHTML = formatoPorcentaje(porcentajeEgreso);
    document.getElementById('ingresos').innerHTML = formatoMoneda(totalIngresos());
    document.getElementById('egresos').innerHTML = formatoMoneda(totalEgresos());
}

// Función para formato de moneda
const formatoMoneda = valor => {
    return valor.toLocaleString("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 2 });
}

// Función para formato de porcentaje
const formatoPorcentaje = valor => {
    return valor.toLocaleString("es-MX", { style: "percent", minimumFractionDigits: 2 });
}

// Función para crear el HTML de un ingreso
const crearIngresoHTML = ingreso => {
    const ingresoHTML = `
        <div class="elemento limpiarEstilos">
            <div class="elemento_descripcion">${ingreso.descripcion}</div>
            <div class="derecha limpiarEstilos">
                <div class="elemento_valor">${formatoMoneda(ingreso.valor)}</div>
                <div class="elemento_eliminar">
                    <button class="elemento_eliminar--btn" onclick="eliminarIngreso(${ingreso.id})">
                        <ion-icon name="close-circle-outline"></ion-icon>
                    </button>
                </div>
            </div>
        </div>
    `;
    return ingresoHTML;
}

// Función para cargar todos los ingresos en el HTML
const cargarIngresos = () => {
    let ingresosHTML = "";
    for (let ingreso of ingresos) {
        ingresosHTML += crearIngresoHTML(ingreso);
    }
    document.getElementById('lista-ingresos').innerHTML = ingresosHTML;
}

// Función para eliminar un ingreso por id
const eliminarIngreso = id => {
    const indexEliminar = ingresos.findIndex(ingreso => ingreso.id === id);
    if (indexEliminar !== -1) {
        ingresos.splice(indexEliminar, 1);
        cargarCabecero();
        cargarIngresos();
    }
}

// Función para crear el HTML de un egreso
const crearEgresoHTML = egreso => {
    const egresoHTML = `
        <div class="elemento limpiarEstilos">
            <div class="elemento_descripcion">${egreso.descripcion}</div>
            <div class="derecha limpiarEstilos">
                <div class="elemento_valor">${formatoMoneda(egreso.valor)}</div>
                <div class="elemento_porcentaje">${formatoPorcentaje(egreso.valor / totalEgresos())}</div>
                <div class="elemento_eliminar">
                    <button class="elemento_eliminar--btn" onclick="eliminarEgreso(${egreso.id})">
                        <ion-icon name="close-circle-outline"></ion-icon>
                    </button>
                </div>
            </div>
        </div>
    `;
    return egresoHTML;
}

// Función para cargar todos los egresos en el HTML
const cargarEgresos = () => {
    let egresosHTML = "";
    for (let egreso of egresos) {
        egresosHTML += crearEgresoHTML(egreso);
    }
    document.getElementById('lista-egresos').innerHTML = egresosHTML;
}

// Función para eliminar un egreso por id
const eliminarEgreso = id => {
    const indexEliminar = egresos.findIndex(egreso => egreso.id === id);
    if (indexEliminar !== -1) {
        egresos.splice(indexEliminar, 1);
        cargarCabecero();
        cargarEgresos();
    }
}

// Función para agregar un dato desde el formulario
const agregarDato = () => {
    const forma = document.getElementById('forma');
    const tipo = document.getElementById('tipo').value;
    const descripcion = document.getElementById('descripcion').value;
    const valor = parseFloat(document.querySelector('.agregar_valor').value);

    if (descripcion !== "" && !isNaN(valor) && valor > 0) {
        if (tipo === "ingreso") {
            ingresos.push(new Ingreso(descripcion, valor));
            cargarCabecero();
            cargarIngresos();
        } else if (tipo === "egreso") {
            egresos.push(new Egreso(descripcion, valor));
            cargarCabecero();
            cargarEgresos();
        }

        // Limpiar formulario
        document.getElementById('descripcion').value = "";
        document.querySelector('.agregar_valor').value = "0";
    }
}

// Función principal para inicializar la app
const cargarApp = () => {
    cargarCabecero();
    cargarIngresos();
    cargarEgresos();
}
