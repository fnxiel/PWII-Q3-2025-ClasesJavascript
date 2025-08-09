//const Persona = require('./models/Persona')

var colors = require('colors');

const {cpersona, cpersona2, cpersona3, empleado} = require('./inicializacion')
const Direccion = require('./models/Direccion')
const Pasatiempo = require('./models/Pasatiempo')


///PERSONA
//cpersona.id = 1
//cpersona.nombre = "Luke"
// console.log(cpersona)
// console.log(cpersona2)
// console.log(cpersona3)
//cpersona.saludar("C3P0")
//cpersona2.saludar(cpersona.nombre)
//cpersona3.saludar(cpersona2.nombre)
//cpersona.decirEdad()
//cpersona.presentarse("C3P0")
console.log(cpersona.nombreCompleto)
cpersona.nombre = "Otro nombre"
console.log(cpersona.nombre.green)
console.log(cpersona.apellido)
console.log(cpersona.nombreCompleto.bgBlue)

const direccionCasa = new Direccion("CEUTEC", 1, 2, "Francisco Morazán", "Distrito Central")

cpersona.cambiarDireccion(direccionCasa)
cpersona.decirDireccion()


//EMPLEADOS
console.log(empleado)

empleado.presentarse("Jefe")
//trabajo
empleado.trabajar(10)
empleado.trabajar(5)
empleado.trabajar(15)

//Quincena
empleado.cobrar()
//Trabajo
empleado.trabajar(5)

//Funciones de bloque
function Sumar(a, b){
    return a + b
}

//Funciones de flecha
const SumarF = (a, b) => {
    return a + b
}

//Funciones de flecha con return inmediato
const SumarFR = (a, b) => a + b

// console.log(Sumar(1,2))
// console.log(SumarF(1,2))
// console.log(SumarFR(1,2))

const numeros = [1,2,3,4,5]

//Map
const numerosDoble = numeros.map(elemento => elemento * 2)

//Foreach
const numerosDobleFE = numeros.forEach(elemento => elemento * 2)

// console.log(numerosDoble)
// console.log(numerosDobleFE)

const pasatiempo1 = new Pasatiempo(1, "Jugar videojuegos", "Entretenimiento")
const pasatiempo2 = new Pasatiempo(2, "Leer libros", "Lectura")
const pasatiempo3 = new Pasatiempo(3, "Jugar juegos de mesa", "Entretenimiento")

cpersona.decirPasatiempos()
cpersona.agregarPasatiempo(pasatiempo1)
cpersona.agregarPasatiempo(pasatiempo2)
cpersona.agregarPasatiempo(pasatiempo3)
cpersona.decirPasatiempos()

cpersona.buscarPasatiempoPorId(2)
cpersona.buscarPasatiempoPorId(4)

cpersona.buscarPasatiempoPorCategoria("Entretenimiento")
cpersona.buscarPasatiempoPorCategoria("Viajes")

console.log("Antes", pasatiempo3)
pasatiempo3.descripcion = "Jugar ajedréz"
console.log("Después", pasatiempo3)
cpersona.actualizarPasatiempo(pasatiempo3)
cpersona.buscarPasatiempoPorId(3)

cpersona.eliminarPasatiempo(2)
cpersona.decirPasatiempos()