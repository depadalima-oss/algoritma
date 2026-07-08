const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan angka (1-10): ", (n) => {

    n = Number(n);

    switch (n) {
        case 1: console.log("I"); break;
        case 2: console.log("II"); break;
        case 3: console.log("III"); break;
        case 4: console.log("IV"); break;
        case 5: console.log("V"); break;
        case 6: console.log("VI"); break;
        case 7: console.log("VII"); break;
        case 8: console.log("VIII"); break;
        case 9: console.log("IX"); break;
        case 10: console.log("X"); break;
        default:
            console.log("Input harus 1 sampai 10");
    }

    rl.close();
});