const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingrese el nombre del empleado: ", (nombre) => {
    rl.question("Ingrese la cantidad de horas trabajadas: ", (horasTexto) => {
        rl.question("Ingrese el pago por hora: ", (pagoTexto) => {

            const horas = parseFloat(horasTexto);
            const pagoHora = parseFloat(pagoTexto);

            const salario = horas * pagoHora;

            console.log("\n--- RESULTADOS ---");
            console.log("Empleado:", nombre);
            console.log("Horas trabajadas:", horas);
            console.log("Pago por hora: $", pagoHora);
            console.log("Salario semanal: $", salario.toFixed(2));

            rl.close();
        });
    });
});