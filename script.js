const folderName = "smartphones";
let products;

fetch(`data/${folderName}/products.json`)
  .then((res) => res.json())
  .then((data) => {
    console.log(data);
    products = data.products;
    // ici la variable products contient tous les téléphones
    affiche(products);
    // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML
  });

/*----------------Fonction d'affichage-------------------*/

// rôle : affiche les téléphones dans la section id=productcontainer
// paramètres : smartphones, tableau des smartphones
// retour : aucun
function affiche(smartphones) {
  let section = document.getElementById("productsContainer");
  section.innerHTML = "";

  // je parcours mon tableau de smartphones :
  // pour chacun des téléphones :
  smartphones.forEach((smartphone) => {

    // je construis le template en injectant la donnée
    let template = `<article class="product-card">
  <div class="product-image">
        <img src="${smartphone.thumbnail}" alt="${smartphone.title}">
         <div class="favorite-button-wrapper hidden">
            <button class="favorite-button" type="button" aria-label="Ajouter ${smartphone.title} aux favoris">
              <i class="fa-regular fa-heart" aria-hidden="true"></i>
              <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
            </button>
          </div>
        <h3>${smartphone.title}</h3>
        <p>${smartphone.description}</p>
        <div class="product-info">
        <p class="product-brand"> ${smartphone.brand}</p>
        <div class="product-meta flex align-center space-between">
          <span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i> ${smartphone.rating}</span>
          <span class="product-stock">en stock ${smartphone.stock}</span>
        </div>
        <p class="product-price">${smartphone.price} €</p>
      </div>
    </article>

    </div>`

    // j'affiche mon template dans mon HTML
    section.innerHTML += template;
  });

  // je rend mon bouton favoris cliquable
  // je veux que tous mes boutons favoris soient affichés sur toutes mes cartes
  let cartes = document.querySelectorAll(".product-card");
  // pour chaque carte de ma variable
  cartes.forEach((carte) => {
    // je veux un bouton favoris
    let bouton = carte.querySelector(".favorite-button");
    // j'écoute le clic du bouton
    bouton.addEventListener("click", () => {
      //je vais utiliser Toggle pour cliquer et décliquetr le bouton
      carte.classList.toggle("is-favorite");
    });
  });
}

// je trie les produits 
let trierLesProduits = document.querySelectorAll("sort-produits");
// trier les téléphones par ordre alphabétique dans ma page web
let trierParOrdreAlphabétique = document.sort(a=>z)
// intéractivité du bouton rechercher
let bouton = liste.querySelector(".rechercher");







