const express = require('express')
const router = express.Router()

const { crearTarea } = require('./../controllers/tarea.controller')
const validarToken = require('./../middlewares/auth.middleware')

router.post('/tarea/crear', validarToken, crearTarea)

module.exports = router