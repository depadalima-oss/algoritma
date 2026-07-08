const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan nilai pixel: ", (pixel) => {

    pixel = Number(pixel);

    if (pixel < 0) {
        pixel = 0;
    } else if (pixel > 255) {
        pixel = 255;
    }

    console.log("Nilai pixel =", pixel);

    rl.close();
});