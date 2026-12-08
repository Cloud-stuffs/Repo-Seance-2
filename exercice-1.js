
let b = 0;
let max = 0;
let min = 10;

for (let i = 1; i <= 10; i++) {
    let a = (i * 7) % 11;

    if (a > max) {
        max = a;
    }

    if (a < min) {
        min = a;
    }

}

console.log("Maximum :", max);
console.log("Minimum :", min);
