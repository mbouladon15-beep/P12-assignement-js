const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`)
.then(res => res.json())
.then(data => {
  console.log(data);
  products = data.products;
  // ici la variable products contient tous les téléphones
affiche(products)
  // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML

});



/*----------------Fonction d'affichage-------------------*/

// rôle : affiche les téléphones dans la section id=productcontainer
// paramètres : smartphones, tableau des smartphones
// retour : aucun

function affiche(smartphones){
  let section = document.getElementById("productsContainer")
  section.innerHTML=""

// je parcours mon tableau de smartphones :
// pour chacun des téléphones :
smartphones.forEach(smartphone => {
  // je construis le template en injectant la donnée
  let template = `<div class="card">
        <img src="${smartphone.thumbnail}" alt="${smartphone.title}">
        <h2>${smartphone.title}</h2>
        <h3>${smartphone.description}</h3>
    </div>`


    // j'affiche mon template dans mon HTML
    section.innerHTML += template
});
}
