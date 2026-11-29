import { getAll, getById,} from "./services/serieService.js";
import { AfficherLescarte  } from "./ui/cards.js";
import { ajouterSeries  } from "./ui/form.js";


const frmaulaireAjouter = document.querySelector("#frmaulaireAjouter");
let series = []
init();
async function init() {
  series = await getAll();

  AfficherLescarte(series);

  console.log(series)
 

  
  
  //   const serie = await getById(1);

  //   console.log(serie);
  // AfficherLescarte([serie]);

  
}
frmaulaireAjouter.addEventListener("submit", (e) => {
  e.preventDefault();
  ajouterSeries(series);
 
});


 



