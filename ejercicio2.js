const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingrese el precio del producto: ", (precioTexto) => {
    rl.question("Ingrese el porcentaje de descuento: ", (descuentoTexto) => {

        const precio = parseFloat(precioTexto);
        const porcentaje = parseFloat(descuentoTexto);

        const valorDescuento = precio * (porcentaje / 100);
        const precioFinal = precio - valorDescuento;

        console.log("\n--- RESULTADOS ---");
        console.log("Precio original: $", precio.toFixed(2));
        console.log("Descuento: $", valorDescuento.toFixed(2));
        console.log("Precio final: $", precioFinal.toFixed(2));

        rl.close();
    });
});