
function calculerPrixTTC(prixHT, tauxTVA) {
    return prixHT * (1 + tauxTVA / 100);
}

function appliquerRemise(prix, pourcentage) {
    return prix - (prix * pourcentage / 100);
}

function validerProduit(nom, prix, quantite) {

    if (typeof nom !== "string" || nom.trim().length < 2) {
        return "Nom invalide : au moins 2 caractères requis";
    }

    if (prix <= 0 || !Number.isFinite(prix)) {
        return "Prix invalide : doit être supérieur à 0";
    }

    if (!Number.isInteger(quantite) || quantite < 0) {
        return "Quantité invalide : doit être un entier supérieur ou égal à 0";
    }

    return "";
}

//Verification des fonctions avec les exemples

console.log("Verfication");

console.log(validerProduit("Stylo", 500, 10));

console.log(validerProduit(" A ", 500, 10));

console.log(validerProduit("Stylo", -5, 10));

console.log(validerProduit("Stylo", 500, 2.5));
