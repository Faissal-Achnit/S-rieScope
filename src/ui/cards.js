import { remove, getById, update } from "../services/serieService.js";

const cardes = document.querySelector("#cardes");


const inputNom = document.querySelector("#nom-serie");

const inputGenre = document.querySelector("#Genre")
const inputDescription = document.querySelector("#description");
const titleAjouter = document.querySelector("#title-ajouter");

const buttonAjouter = document.querySelector("#button-ajouter");

let idModificattion = null;
export function AfficherLescarte(series) {
  cardes.textContent = "";
  series.forEach((serie) => {
    const article = document.createElement("article");
    article.classList.add(
      "rounded-[14px]",
      "border",
      "border-[#393939]",
      "bg-[#191919]",
      "overflow-hidden",
    );
    const imgeContanire = document.createElement("div");
    imgeContanire.classList.add("flex", "flex-col");

    const image = document.createElement("img");
    image.textContent = serie.image;
    image.classList.add(
      "rounded-[9px]",
      "w-full",
      "aspect-video",
      "object-cover",
    );
    image.setAttribute(
      "src",
      serie.image?.original || serie.image?.medium || "./assets/main.svg",
    );

    const genres = document.createElement("div");
    genres.className = "p-2";

    const nameMovie = document.createElement("p");
    nameMovie.classList.add("text-[#FAFAFA]", "text-[15px]", "font-bold");
    nameMovie.textContent = serie.name;

    const genresContanire = document.createElement("div");

    genresContanire.className = "flex gap-2 flex-wrap";

    serie.genres.forEach((genre) => {
      const span = document.createElement("span");
      span.textContent = genre;
      span.className =
        "border-[#292929] p-1 bg-[#292929] border rounded-[9px] text-[#EEEEEE] text-[11px]";
      genresContanire.appendChild(span);
    });

    const descrption = document.createElement("div");
    descrption.className =
      "text-[9px] font-normal text-[#BABABA] leading-3 line-clamp-2 mt-2";

    const temp = document.createElement("div");
    temp.innerHTML = serie.summary || "";

    descrption.textContent = temp.textContent;

    const button_Suprimer = document.createElement("button");
    button_Suprimer.textContent = "Suprimer";
    button_Suprimer.classList.add(
      "bg-red-500",
      "hover:bg-red-700",
      "rounded-xl",
      "text-white",
      "font-bold",
      "px-3",
      "py-2",
      "cursor-pointer",
    );

    const div = document.createElement("div")
    div.className = "flex justify-around mt-[5px] mb-[12px]"


    button_Suprimer.addEventListener("click", () => {
    remove(serie.id)
      
      series = series.filter((el) => el.id != serie.id);
      AfficherLescarte(series);
      
    });

    const button_Modification = document.createElement("button");
    button_Modification.textContent = "Modfier";
    button_Modification.classList.add(
      "bg-blue-500",
      "hover:bg-blue-700",
      "rounded-xl",
      "text-white",
      "font-bold",
      "px-3",
      "py-2",
      "cursor-pointer",
    );
    button_Modification.addEventListener("click", async () => {

    let serieModifiee = await getById(serie.id);
    
     inputNom.value  = serieModifiee.name
    inputDescription.value  = serieModifiee.summary;
     inputGenre.value =  serieModifiee.genres;
   titleAjouter.textContent = "Modifier une série"
   buttonAjouter.textContent = "Enregistrer"
   if(serieModifiee.id != null){  
      document.querySelector("#button-ajouter").addEventListener("submit", event=>{
        event.preventDefault()
          console.log( inputGenre.value);
          serieModifiee.name = "test bro"
          serieModifiee.summary = serieModifiee.summary
          serieModifiee.genres =  inputGenre.value

      })
  
      
    }
    

     
       
     
    })

    imgeContanire.appendChild(image);
    genres.appendChild(nameMovie);
    genres.appendChild(genresContanire);
    genres.appendChild(descrption);

    article.appendChild(imgeContanire);
    article.appendChild(genres);
    div.appendChild(button_Suprimer);
    div.appendChild(button_Modification);
    article.appendChild(div)
    cardes.appendChild(article);
  });

  series.forEach((element) => {
    element.genres.forEach((genre) => {
      let existe = false;

      document.querySelectorAll("#select option").forEach((option) => {
        if (option.value === genre) {
          existe = true;
        }
      });

      if (!existe) {
        const opt = document.createElement("option");

        opt.textContent = genre;
        opt.value = genre;

        select.appendChild(opt);
      }
    });
  });
}
