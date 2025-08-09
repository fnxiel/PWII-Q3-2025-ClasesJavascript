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

    //pasatiempos = ["Jugar video juegos", "Escuchar música", "Pintar"]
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

    ///CRUD

    ///Create - Crear
    agregarPasatiempo(pasatiempo){
        console.log(`Agregando el pasatiempo, ${pasatiempo.descripcion}, con id ${pasatiempo.id} y categoria ${pasatiempo.categoria}`)
        this.pasatiempos.push(pasatiempo)
    }

    ///Read - Leer / Buscar
    decirPasatiempos(){
        //Select * pasatiempos
        //console.log(this.pasatiempos)

        //for
        console.log("Mis pasatiempos son:")
        // for (let index = 0; index < this.pasatiempos.length; index++) {
        //     const pasatiempo = this.pasatiempos[index];
        //     console.log(`${index + 1}. ${pasatiempo}`)
        // }

        //map
        // //con Funciones de flecha
        // this.pasatiempos.map((elemento, i) => console.log(`${i + 1}. ${elemento}`))

        // //con Funciones de bloque
        // this.pasatiempos.map(function (elemento){
        //     console.log(`${elemento}`)
        // })

        if(this.pasatiempos.length == 0){
            console.log("No tengo pasatiempos")
            //retorno prematuro - early return
            return
        } 

        //forEach
        this.pasatiempos.forEach((elemento, i) => console.log(`${elemento.id}. ${elemento.descripcion} - ${elemento.categoria}`))

    }

    //Buscar por id
    buscarPasatiempoPorId(id){
        const pasatiempo = this.pasatiempos.find(elemento => elemento.id === id)
        if(pasatiempo){
            console.log(`Encontrado el pasatiempo con id ${pasatiempo.id}: ${pasatiempo.descripcion}`)
        }else{
            console.log(`No se encontró ningún pasatiempo con el id ${id}`)
        }
    }

    //Buscar por categoria
    buscarPasatiempoPorCategoria(categoria){
        const pasatiemposFiltrados = this.pasatiempos.filter(elemento => elemento.categoria === categoria)
        if(pasatiemposFiltrados.length > 0){
            console.log(`Pasatiempos con categoria: ${categoria}`)
            console.log(`---------------------------------------`)
            pasatiemposFiltrados.forEach(elemento => {
                console.log(`Id ${elemento.id}: ${elemento.descripcion}`)
            })
        }else{
            console.log(`No se encontraron pasatiempos con la categoria ${categoria}`)
        }
    }

    //Update - Actualizar
    actualizarPasatiempo(pasatiempoActualizado){
        let resultado = this.pasatiempos.find(pasatiempo => pasatiempo.id === pasatiempoActualizado.id)
        if(resultado){
            resultado = pasatiempoActualizado
            console.log(`Modificado el pasatiempo con id ${pasatiempoActualizado.id}`)
        }else{
            console.log(`No se encontró ningún pasatiempo con el id ${id}`)
        }
    }

    //Delete - Eliminar
    eliminarPasatiempo(id){
        this.pasatiempos = this.pasatiempos.filter(pasatiempo => pasatiempo.id !== id)
        console.log(`Se eliminó el pasatiempo con id ${id}`)
    }

}

module.exports = Persona