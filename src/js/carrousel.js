// index.html — carrousel des producteurs (boutons Précédent/Suivant)
const carousel = document.querySelector(".liste-producteurs__cartes--carrousel");
const prevButton = document.querySelector(".carrousel-commandes__precedent");
const nextButton = document.querySelector(".carrousel-commandes__suivant");

// Largeur de défilement d'un item
const premierItem = document.querySelector(".liste-producteurs__cartes--carrousel > li");
const scrollAmount = premierItem.clientWidth;

if (carousel) {
  // Scroll au clic sur le bouton précédent
  prevButton.addEventListener("click", () => {
    carousel.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  });

  // Scroll au clic sur le bouton suivant
  nextButton.addEventListener("click", () => {
    carousel.scrollBy({ left: scrollAmount, behavior: "smooth" });
  });
}
