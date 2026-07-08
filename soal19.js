const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan tinggi badan (cm): ", (tinggi) => {
    rl.question("Masukkan berat badan (kg): ", (berat) => {

        tinggi = Number(tinggi);
        berat = Number(berat);

        let ideal = (tinggi - 100) - ((tinggi - 100) * 0.1);

        console.log("Berat badan ideal =", ideal.toFixed(2), "kg");

        if (berat >= ideal - 2 && berat <= ideal + 2) {
            console.log("Status: Berat badan IDEAL");
        } else {
            console.log("Status: Berat badan TIDAK IDEAL");
        }

        rl.close();
    });
});