const express = require('express')
const router = express.Router()

const {
    crearTarea, 
    traerTareas, 
    traerTareaPorId,
    actualizarTarea,
    eliminarTarea
} = require('./../controllers/tarea.controller')
const validarToken = require('./../middlewares/auth.middleware')

// CRUD
router.post('/tarea/crear', validarToken, crearTarea)
router.get('/tareas', validarToken, traerTareas)
router.get('/tarea/:id', validarToken, traerTareaPorId)
router.patch('/tarea/:id', validarToken, actualizarTarea)
router.delete('/tarea/:id', validarToken, eliminarTarea)

module.exports = router