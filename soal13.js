const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan sebuah karakter angka: ", (karakter) => {

    let angka = Number(karakter);

    console.log("Nilai angka =", angka);

    rl.close();
});