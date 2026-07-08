const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan total belanja: Rp ", (total) => {

    total = Number(total);

    let diskon = 0;

    if (total > 100000) {
        diskon = total * 0.10;
    }

    let bayar = total - diskon;

    console.log("\nDiskon : Rp", diskon);
    console.log("Total Bayar : Rp", bayar);

    rl.close();
});