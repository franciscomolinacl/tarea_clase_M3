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
                break;

            case "2":
                break;

            case "3":
                break;

            case "4":
                break;

            case "5":
                break;

            case "6":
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

iniciarAplicacion();