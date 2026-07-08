const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan tinggi badan (cm): ", (tinggi) => {

    tinggi = Number(tinggi);

    let beratIdeal = (tinggi - 100) - ((tinggi - 100) * 10 / 100);

    console.log("\nBerat Badan Ideal =", beratIdeal.toFixed(2), "kg");

    rl.close();
});