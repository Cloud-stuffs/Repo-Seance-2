
function calculerTotalHT(prix, quantite) {
    return prix * quantite;
}

function appliquerRemise(totalHT, remise) {
    return totalHT - (totalHT * remise / 100);
}

function calculerTTC(totalApresRemise) {
    return totalApresRemise * 1.20;
}

function formaterMontant(montant) {
    return montant.toFixed(2) + " Ar";
}

function afficherFacture(nom, prix, quantite, remise) {
    let totalHT = calculerTotalHT(prix, quantite);
    let totalRemise = appliquerRemise(totalHT, remise);
    let totalTTC = calculerTTC(totalRemise);

    console.log("FACTURE:");
    console.log("Produit :", nom);
    console.log("Prix unitaire :", formaterMontant(prix));
    console.log("Quantité :", quantite);
    console.log("Remise :", remise + " %");
    console.log("Total HT :", formaterMontant(totalHT));
    console.log("Total TTC :", formaterMontant(totalTTC));
}

afficherFacture("Cahier A4", 2500, 10, 10);
