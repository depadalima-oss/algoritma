const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Tanggal pertama (dd): ", (d1) => {
    rl.question("Bulan pertama (mm): ", (m1) => {
        rl.question("Tahun pertama (yy): ", (y1) => {

            rl.question("\nTanggal kedua (dd): ", (d2) => {
                rl.question("Bulan kedua (mm): ", (m2) => {
                    rl.question("Tahun kedua (yy): ", (y2) => {

                        let total1 = Number(y1) * 365 + Number(m1) * 30 + Number(d1);
                        let total2 = Number(y2) * 365 + Number(m2) * 30 + Number(d2);

                        let selisih = Math.abs(total2 - total1);

                        let tahun = Math.floor(selisih / 365);
                        selisih %= 365;

                        let bulan = Math.floor(selisih / 30);
                        let hari = selisih % 30;

                        console.log("\nSelisih:");
                        console.log("Tahun :", tahun);
                        console.log("Bulan :", bulan);
                        console.log("Hari  :", hari);

                        rl.close();
                    });
                });
            });

        });
    });
});