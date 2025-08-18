import { IActor } from "./models/IActor"
import { IPelicula } from "./models/IPelicula"

console.log("Hola mundo modificado")

//Asignacion implicita
var mensaje = "Hola"
console.log(mensaje)
// mensaje = 0
// mensaje = true
// mensaje = new Date()
// mensaje = null
// mensaje = undefined
// mensaje = {} //Objetos
// mensaje = [] //Arreglos

var numerico = 1
//numerico = ""

//Asignacion explicita
var telefono: number | string

telefono = 1
telefono = ""

var observacion: string | null

observacion = ""
observacion = null

var estado: "Activo" | "Inactivo"
estado = "Activo"



function reproducir(): string
{
    return "Reproduciendo la pelicula"
}

function decirDuracion(horasTrabajadas: number): number
{
    return horasTrabajadas
}

var pelicula1: IPelicula = {
    titulo: "Star wars",
    descripcion: "Guerra de las galaxias",
    observacion: "",
    lanzamiento: 1980,
    actores: [
        {
            nombre: "Mark Hammil",
            edad: 60
        }
    ],
    reproducir: reproducir,
    decirDuracion: decirDuracion
}

var actor1: IActor = {
    nombre: "Carrie Fisher",
    edad: 40
}

var pelicula2: IPelicula = {
    titulo: "",
    lanzamiento: 0,
    descripcion: "",
    actores: [actor1],
    reproducir(): string{ 
        return "Otro tipo de saludo"
    },
    decirDuracion(horasTrabajadas: number): number 
    {
        return horasTrabajadas * 2
    }
}

//Arreglos

