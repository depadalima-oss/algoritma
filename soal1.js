const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan jumlah detik: ", (detik) => {
    detik = Number(detik);

    let hari = Math.floor(detik / 86400);
    let sisa = detik % 86400;

    let jam = Math.floor(sisa / 3600);
    sisa %= 3600;

    let menit = Math.floor(sisa / 60);
    let detikAkhir = sisa % 60;

    console.log("\nHasil:");
    console.log("Hari  :", hari);
    console.log("Jam   :", jam);
    console.log("Menit :", menit);
    console.log("Detik :", detikAkhir);

    rl.close();
});