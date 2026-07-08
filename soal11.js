const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan bilangan pertama: ", (a) => {
    rl.question("Masukkan bilangan kedua: ", (b) => {
        rl.question("Masukkan bilangan ketiga: ", (c) => {

            let angka = [Number(a), Number(b), Number(c)];

            angka.sort((x, y) => x - y);

            console.log("\nUrutan dari kecil ke besar:");
            console.log(angka.join(" "));

            rl.close();
        });
    });
});