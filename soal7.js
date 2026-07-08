const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan panjang (meter): ", (meter) => {

    meter = Number(meter);

    let inchi = meter / 0.0254;
    let kaki = meter / 0.3048;
    let yard = meter / 0.9144;

    console.log("\nHasil Konversi:");
    console.log("Inchi :", inchi.toFixed(2));
    console.log("Kaki  :", kaki.toFixed(2));
    console.log("Yard  :", yard.toFixed(2));

    rl.close();
});