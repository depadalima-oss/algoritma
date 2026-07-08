const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan total belanja: ", (belanja) => {

    belanja = Number(belanja);

    let hasil = Math.floor(belanja / 25) * 25;

    console.log("Hasil pembulatan =", hasil);

    rl.close();
});