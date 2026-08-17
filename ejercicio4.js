const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingrese el precio unitario: ", (precioTexto) => {
    rl.question("Ingrese la cantidad que desea comprar: ", (cantidadTexto) => {

        const precio = parseFloat(precioTexto);
        const cantidad = parseInt(cantidadTexto);

        const total = precio * cantidad;

        console.log("\n--- RESULTADO ---");
        console.log("Precio unitario: $", precio.toFixed(2));
        console.log("Cantidad:", cantidad);
        console.log("Total a pagar: $", total.toFixed(2));

        rl.close();
    });
});