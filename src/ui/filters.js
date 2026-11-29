
const inputrechrecher = document.querySelector("#rechreche");

const select = document.querySelector("#select");

export function rechercherEtfiltter() {
  const nom = inputrechrecher.value.toLowerCase().trim();
  const genre = select.value;

  const resulta = series.filter((serie) => {
    const rechercheNom = serie.name.toLowerCase().includes(nom);

    const rechercheGenre =
      genre === "Tous les genres" || serie.genres.includes(genre);

    return rechercheNom && rechercheGenre;
  });

  AfficherLescarte(resulta);
}

inputrechrecher.addEventListener("input", rechercherEtfiltter);

select.addEventListener("change", rechercherEtfiltter);
