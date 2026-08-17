const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingrese cualquier dato: ", (dato) => {

    const resultadoParseFloat = parseFloat(dato);
    const resultadoIsNaN = isNaN(resultadoParseFloat);

    console.log("\n--- RESULTADOS ---");
    console.log("Dato ingresado:", dato);
    console.log("Resultado de parseFloat():", resultadoParseFloat);
    console.log("Resultado de isNaN():", resultadoIsNaN);

    rl.close();
});