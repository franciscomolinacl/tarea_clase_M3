function mostrarBienvenida() {
    console.log("Bienvenido a la Calculadora de Consola");
    alert("Bienvenido a la Calculadora de Consola");
}

function mostrarMenu() {
    return prompt(
        `Por favor elija una opción:
1. Sumar
2. Restar
3. Multiplicar
4. Dividir
5. Ver historial
6. Filtrar historial por operación
7. Salir`
    );
}


function iniciarAplicacion() {
    let continuar = true;

    mostrarBienvenida();

    while (continuar) {
        const opcion = mostrarMenu();

        switch (opcion) {
            case "1":
                realizarOperacion("suma");
                break;

            case "2":
                realizarOperacion("resta");
                break;

            case "3":
                realizarOperacion("multiplicacion");
                break;

            case "4":
                realizarOperacion("division");
                break;

            case "5":
                verHistorial();
                break;

            case "6":
                filtrarHistorial();
                break;

            case "7":
                alert("Gracias por usar la calculadora.");
                console.log("Aplicación finalizada.");
                continuar = false;
                break;

            default:
                alert("Opción inválida. Intentá nuevamente.");
                break;
        }
    }
}

function pedirNumero(mensaje) {
    let numero = Number(prompt(mensaje));

    while (isNaN(numero)) {
        alert("Error: tenés que ingresar un número válido.");
        numero = Number(prompt(mensaje));
    }

    return numero;
}

function sumar(a, b) {
    return a + b;
}

function restar(a, b) {
    return a - b;
}

function multiplicar(a, b) {
    return a * b;
}

function dividir(a, b) {
    if (b === 0) {
        return "No se puede dividir por cero";
    }

    return a / b;
}

function guardarOperacion(tipo, numeroA, numeroB, resultado) {
    const operacion = {
        tipo: tipo,
        numeroA: numeroA,
        numeroB: numeroB,
        resultado: resultado
    };

    historial.push(operacion);
}

function mostrarResultado(tipo, numeroA, numeroB, resultado) {
    console.log("Operación:", tipo);
    console.log("Primer número:", numeroA);
    console.log("Segundo número:", numeroB);
    console.log("Resultado:", resultado);

    alert("El resultado es: " + resultado);
}

function realizarOperacion(tipo) {
    const numeroA = pedirNumero("Ingresá el primer número:");
    const numeroB = pedirNumero("Ingresá el segundo número:");

    let resultado;

    switch (tipo) {
        case "suma":
            resultado = sumar(numeroA, numeroB);
            break;

        case "resta":
            resultado = restar(numeroA, numeroB);
            break;

        case "multiplicacion":
            resultado = multiplicar(numeroA, numeroB);
            break;

        case "division":
            resultado = dividir(numeroA, numeroB);
            break;

        default:
            resultado = "Operación no válida";
            break;
    }

    guardarOperacion(tipo, numeroA, numeroB, resultado);
    mostrarResultado(tipo, numeroA, numeroB, resultado);
}

function verHistorial() {
    if (historial.length === 0) {
        console.log("Todavía no hay operaciones en el historial.");
        alert("Todavía no hay operaciones en el historial.");
        return;
    }

    console.log("Historial de operaciones:");

    for (let i = 0; i < historial.length; i++) {
        console.log(
            i + 1 + ". " +
            historial[i].tipo + ": " +
            historial[i].numeroA + " y " +
            historial[i].numeroB + " = " +
            historial[i].resultado
        );
    }
}

function filtrarHistorial() {
        if (historial.length === 0) {
        console.log("Todavía no hay operaciones en el historial.");
        alert("Todavía no hay operaciones en el historial.");
        return;
    }
    const tipoBuscado = prompt(
        "¿Qué operación quieres buscar?\n" +
        "suma\n" +
        "resta\n" +
        "multiplicacion\n" +
        "division"
    );

    const operacionesFiltradas = historial.filter(function (operacion) {
        return operacion.tipo === tipoBuscado;
    });

    if (operacionesFiltradas.length === 0) {
        console.log("No hay operaciones de tipo:", tipoBuscado);
        alert("No hay operaciones de ese tipo.");
        return;
    }

    console.log("Operaciones filtradas por:", tipoBuscado);

    operacionesFiltradas.forEach(function (operacion) {
        console.log(operacion);
    });
}
historial = [];
iniciarAplicacion();