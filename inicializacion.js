const Persona = require('./models/Persona')
const Empleado = require('./models/Empleado')

const cpersona = new Persona(1, "Luke", "Skywalker", 25)
const cpersona2 = new Persona(2, "Leia", "Organa", 25)
const cpersona3 = new Persona(3, "Darth", "Vader", 50)

const empleado = new Empleado(4, "Han", "Solo", 35, 1000, "Cajero")

module.exports = { cpersona, cpersona2, cpersona3, empleado }