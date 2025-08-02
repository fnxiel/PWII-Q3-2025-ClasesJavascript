console.log("Hola mundo")

var mensaje = "Hola"
console.log(mensaje)
mensaje = 0
mensaje = true
mensaje = new Date()
mensaje = null
mensaje = undefined
mensaje = {} //Objetos
mensaje = [] //Arreglos

console.log(mensaje)

//Personas
let persona = {
    //Propiedades
    id: 1,
    nombre: "Luke",
    apellido: "Skywalker",
    fechaNacimiento: new Date(),
    edad: 25
}

let persona2 = {
    //Propiedades
    id: 2,
    nombre: "Leia",
    apellido: "Organa",
    fechaNacimiento: new Date(),
    edad: 25
}

let persona3 = {
    //Propiedades
    id: 3,
    nombre: "Darth",
    apellido: "Vader",
    fechaNacimiento: new Date(),
    edad: 50
}
//Casing : camelCase

//Mayus
let persona4 = {
    //Propiedades
    id: 4,
    nombre: "Han",
    apellido: "Solo",
    fechaNacimiento: new Date(),
    edad: 55
}

console.log(persona)
console.log(persona2)
console.log(persona3)

function Saludar(nombre){
    console.log("Hola", nombre)
}

Saludar("Chewaka")
