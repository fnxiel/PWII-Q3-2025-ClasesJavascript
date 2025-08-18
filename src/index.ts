import { Pelicula } from "./models/Pelicula";
import { IPelicula } from "./models/IPelicula";
import { Actor } from "./models/Actor";
import { IActor } from "./models/IActor";


const actor1: IActor = new Actor("Mark Hammil", 50)
const actor2: IActor = new Actor("Carrie Fisher", 45)

const pelicula1: IPelicula = new Pelicula("Star wars", 1980, "Guerra de las galacias")

pelicula1.actores.push(actor1)
pelicula1.actores.push(actor2)

pelicula1.reproducir()
pelicula1.decirDuracion(120)

console.log(pelicula1)
