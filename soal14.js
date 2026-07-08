const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan sebuah karakter: ", (karakter) => {

    let angka;

    if (karakter >= '0' && karakter <= '9') {
        angka = Number(karakter);
    } else {
        angka = -99;
    }

    console.log("Hasil =", angka);

    rl.close();
});