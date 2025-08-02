//const Persona = require('./models/Persona')

var colors = require('colors');

const {cpersona, cpersona2, cpersona3, empleado} = require('./inicializacion')
const Direccion = require('./models/Direccion')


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

