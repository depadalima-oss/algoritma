const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan sebuah bilangan: ", (angka) => {

    angka = Number(angka);

    if (angka % 4 === 0) {
        console.log(angka + " adalah kelipatan 4");
    } else {
        console.log(angka + " bukan kelipatan 4");
    }

    rl.close();
});