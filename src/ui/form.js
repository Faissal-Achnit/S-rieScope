import { create } from "../services/serieService.js";
import { AfficherLescarte } from "./cards.js";

const nomSerie = document.querySelector("#nom-serie");
const Genre = document.querySelector("#Genre");
const description = document.querySelector("#description");

export function ajouterSeries(series) {
  const nomserie = nomSerie.value.toLowerCase().trim();
  const genre = Genre.value.toLowerCase().trim();
  const descriPtion = description.value.toLowerCase().trim();

  if (nomSerie === "" || genre.length === 0 || descriPtion === "") return;

  const nouvelleSerie = {
    name: nomserie,
    genres: genre.split(","),
    summary: descriPtion,
    language: "arabic",
  };
  create(nouvelleSerie)
   
  
  series.push(nouvelleSerie);

  AfficherLescarte(series);

  frmaulaireAjouter.reset();
}
