const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingrese la cantidad de dólares: ", (dolaresTexto) => {
    rl.question("Ingrese el tipo de cambio del euro: ", (cambioTexto) => {

        const dolares = parseFloat(dolaresTexto);
        const cambio = parseFloat(cambioTexto);

        const euros = dolares * cambio;

        console.log("\n--- RESULTADO ---");
        console.log("Dólares: $", dolares.toFixed(2));
        console.log("Tipo de cambio:", cambio);
        console.log("Euros recibidos: €", euros.toFixed(2));

        rl.close();
    });
});