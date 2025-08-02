//Clases - POO.
class Persona {
    //Propiedades - Atributos
    id = 0
    nombre = "Generico"
    apellido
    fechaNacimiento = new Date()
    edad = 0
    direccionCompleta = {
        //Colonia
        //Calle
        //Casa
        //Departamento
        //Municio
    }
    pasatiempos = []

    //constructor
    constructor(id, nombre, apellido, edad){
        this.id = id
        this.nombre = nombre
        this.apellido = apellido
        this.edad = edad
    }

    get nombreCompleto(){
        return `${this.nombre} ${this.apellido}` 
    }

    //Metodos - Funciones
    saludar(nombre){
        console.log(`Hola ${nombre}, me llamo: ${this.nombreCompleto}`)
    }

    decirEdad(){
        console.log(`Tengo ${this.edad} años`)
    }

    cambiarDireccion(direccionNueva){
        this.direccionCompleta = direccionNueva
        console.log("He cambiado de dirección a", direccionNueva)
    }
    
    decirDireccion(){
        console.log(`Vivo en la Colonia: ${this.direccionCompleta.colonia}, con numero de casa ${this.direccionCompleta.casa}. Soy de ${this.direccionCompleta.departamento} del municipio ${this.direccionCompleta.municipio}`)
    }

    presentarse(nombre){
        this.saludar(nombre)
        this.decirEdad()
    }


}

module.exports = Persona