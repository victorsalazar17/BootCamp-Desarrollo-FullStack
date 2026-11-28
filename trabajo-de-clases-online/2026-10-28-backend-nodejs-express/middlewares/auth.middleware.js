const jwt = require('jsonwebtoken')

module.exports = (peticion, respuesta, siguiente) => {
    try{
        const headerAuthorization = peticion.header('Authorization')

        if(!headerAuthorization) {
            return respuesta.status(401).json({
                msg:'No hay Token'
            })
        }

        const token = headerAuthorization.split(' ')[1]

        const decoded = jwt.verify(token, process.env.LLAVE_SECRETA)

        peticion.usuario = decoded

        siguiente()

    } catch(error) {
        return respuesta.status(500).json({
            msg: `Token no es valido: ${ error.message }`
        })
    }
}
