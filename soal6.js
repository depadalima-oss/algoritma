const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan jarak (cm): ", (cm) => {

    cm = Number(cm);

    let km = Math.floor(cm / 100000);
    let sisa = cm % 100000;

    let meter = Math.floor(sisa / 100);
    let centimeter = sisa % 100;

    console.log("\nHasil Konversi:");
    console.log("Kilometer :", km, "km");
    console.log("Meter     :", meter, "m");
    console.log("Centimeter:", centimeter, "cm");

    rl.close();
});