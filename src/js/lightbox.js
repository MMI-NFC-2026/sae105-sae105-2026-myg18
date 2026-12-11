// ferme-du-grand-jardin.html, verger-des-cotes.html — agrandir une photo
// (photo de la fiche ou de la galerie « En images »), avec précédent/suivant
// et un bouton fermer, même technique que le TP5 R112 (<dialog>, showModal()/close())
const lightbox = document.querySelector("#lightbox");

if (lightbox) {
  const lightboxImg = lightbox.querySelector("img");
  const lightboxLegende = lightbox.querySelector("figcaption");
  const boutonsPhotos = document.querySelectorAll(".photo-agrandir");
  let index = 0;

  function afficherPhoto(i) {
    index = (i + boutonsPhotos.length) % boutonsPhotos.length;
    const bouton = boutonsPhotos[index];
    lightboxImg.src = bouton.dataset.fullImg;
    lightboxImg.alt = bouton.querySelector("img").alt;
    lightboxLegende.textContent = bouton.dataset.legende ?? "";
    lightboxLegende.hidden = !bouton.dataset.legende;
  }

  boutonsPhotos.forEach((bouton, i) => {
    bouton.addEventListener("click", () => {
      afficherPhoto(i);
      lightbox.showModal();
    });
  });

  lightbox.querySelector(".lightbox__precedent").addEventListener("click", () => afficherPhoto(index - 1));
  lightbox.querySelector(".lightbox__suivant").addEventListener("click", () => afficherPhoto(index + 1));
  lightbox.querySelector(".lightbox__fermer").addEventListener("click", () => lightbox.close());

  lightbox.addEventListener("click", (evt) => {
    if (evt.target === lightbox) lightbox.close();
  });
}
