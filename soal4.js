const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan x: ", (x) => {
    rl.question("Masukkan y: ", (y) => {
        rl.question("Masukkan z: ", (z) => {

            let temp = x;
            x = y;
            y = z;
            z = temp;

            console.log("\nHasil:");
            console.log("x =", x);
            console.log("y =", y);
            console.log("z =", z);

            rl.close();
        });
    });
});