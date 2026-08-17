const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingrese la longitud en metros: ", (metrosTexto) => {

    const metros = parseFloat(metrosTexto);
    const centimetros = metros * 100;

    console.log("\n--- RESULTADO ---");
    console.log("Metros:", metros);
    console.log("Centímetros:", centimetros);

    rl.close();
});