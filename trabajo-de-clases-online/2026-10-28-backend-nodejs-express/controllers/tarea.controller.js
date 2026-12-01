const Tarea = require('./../models/Tarea')

const crearTarea = async(peticion, respuesta) => {
    try{
        const titulo = peticion.body.titulo
        const descripcion = peticion.body.descripcion
        const id = peticion.usuario.id

        let tarea = await Tarea.findOne({
            titulo: titulo,
            usuario: id
        })

        if(tarea) return respuesta.status(400).json({
            msg: 'Hey, la tarea ya existe!'
        })

        const objetoTarea = {
            titulo,
            usuario: id
        }

        if(descripcion !== undefined) {
            objetoTarea.descripcion = descripcion
        }

        tarea = new Tarea(objetoTarea)

        await tarea.save()

        return respuesta.status(201).json({
            msg: `La tarea ${ titulo } ha sido creada`
        })
    } catch(error) {

        return respuesta.status(500).json({
            msg: `Error al crear tarea: ${ error.message }`
        })
    }
}

const traerTareas = async(peticion, respuesta) => {
    try{
        const tareas = await Tarea.find({
            usuario: peticion.usuario.id
        })

        return respuesta.status(200).json({
            tareas
        })
    } catch(error) {
        return respuesta.status(500).json({
            msg: `Error al traer tareas: ${ error.message }`
        })
    }
}

const traerTareaPorId = async(peticion, respuesta) => {
    try {
        const tareaId = peticion.params.id
        const usuarioId = peticion.usuario.id

        const tarea = await Tarea.findOne({
            _id: tareaId,
            usuario: usuarioId
        })

        return respuesta.status(200).json({
            tarea
        })

    } catch(error) {

        return respuesta.status(500).json({
            msg:`Error al traer tarea por id ${ error.message }`
        })
    }
}

const actualizarTarea = async(peticion, respuesta) => {
    try{
        const tareaId = peticion.params.id
        const userId = peticion.usuario.id
        const completado = peticion.body.completado

        const tarea = await Tarea.findOneAndUpdate(
            {
                _id: tareaId,
                usuario: userId
            },
            { completado },
            {
                returnDocument: 'after', // Devuelve el documento actualizado
                runValidators: true //Corra las validaciones del Schema
            }
        )

        return respuesta.status(200).json({
            tarea
        })
    } catch(error) {

        return respuesta.status(500).json({
            msg: `Error actualizando tarea ${ error.message }`
        })
    }
}

const eliminarTarea = async(peticion, respuesta) => {
    try{
        const tareaId = peticion.params.id
        await Tarea.findByIdAndDelete(tareaId)

        return respuesta.status(200).json({
            msg: 'Elemento eliminado'
        })

    } catch(error) {

        return respuesta.status(500).json({
            msg: `Error eliminando tarea ${ error.message }`
        })
    }
}



module.exports = {
    crearTarea,
    traerTareas,
    traerTareaPorId,
    actualizarTarea,
    eliminarTarea
}