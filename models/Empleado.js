const Persona = require("./Persona")

class Empleado extends Persona {
    salario = 1000
    horasTrabajadas = 0
    puesto

    constructor(id, nombre, apellido, edad, salarioBase, puesto){
        //Constructor base
        super(id, nombre, apellido, edad)

        this.salario = salarioBase
        this.puesto = puesto
    }

    trabajar(horas){
        this.horasTrabajadas = this.horasTrabajadas + horas
        console.log(`He trabajado ${horas} horas, con un total de ${this.horasTrabajadas} horas trabajadas`)
    }

    cobrar(){
        const pago = this.salario * this.horasTrabajadas
        console.log(`Me han pagado ${this.horasTrabajadas} horas de trabajo, por un total de L${pago.toFixed(2)}`)
        this.horasTrabajadas = 0
    }

}

module.exports = Empleado