const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan jumlah hari: ", (hari) => {
    hari = Number(hari);

    let tahun = Math.floor(hari / 365);
    let sisa = hari % 365;

    let bulan = Math.floor(sisa / 30);
    let hariSisa = sisa % 30;

    console.log("\nHasil:");
    console.log("Tahun :", tahun);
    console.log("Bulan :", bulan);
    console.log("Hari  :", hariSisa);

    rl.close();
});