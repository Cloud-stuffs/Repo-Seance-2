//Version determinée

let max = -Infinity;
let min = Infinity;

for (let i = 1; i <= 10; i++) {
    let a = (i * 7) % 11;

    if (a > max) {
        max = a;
    }

    if (a < min) {
        min = a;
    }
}

console.log(min, max);


//Version interactive avec prompt ici

let n = Number(prompt("Combien de nombres voulez-vous saisir ?"));

if (!Number.isInteger(n) || n <= 0) {
    console.log("Nombre invalide !");
}
else {
    let min = Infinity;
    let max = -Infinity;

    for (let i = 1; i <= n; i++) {
        let a = Number(prompt("Entrez le nombre " + i + " :"));

        if (a < min) {
            min = a;
        }

        if (a > max) {
            max = a;
        }
    }

    console.log("Minimum :", min);
    console.log("Maximum :", max);
}


//Fonction plusGrand


function plusGrand(a, b) {
    if (a > b) {
        return a;
    }
    else {
        return b;
    }
}

let x = 5;
let y = 8;
let z = 3;

let resultat = plusGrand(plusGrand(x, y), z);

console.log("Le plus grand est :", resultat);
