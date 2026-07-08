const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan sisi a: ", (a) => {
    rl.question("Masukkan sisi b: ", (b) => {
        rl.question("Masukkan sisi c: ", (c) => {

            a = Number(a);
            b = Number(b);
            c = Number(c);

            let sisi = [a, b, c];
            sisi.sort((x, y) => x - y);

            let x = sisi[0];
            let y = sisi[1];
            let z = sisi[2];

            if (x * x + y * y === z * z) {
                console.log("Segitiga Siku-siku");
            } else if (x * x + y * y > z * z) {
                console.log("Segitiga Lancip");
            } else {
                console.log("Segitiga Tumpul");
            }

            rl.close();
        });
    });
});