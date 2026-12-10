
const jwt = require('jsonwebtoken');

// Verificanodo si el token es válido
const verificarToken = (req, res, next) => {
    try {
        // Obtener el token del header Authorization
        const authorization = req.headers.authorization;

        if (!authorization || !authorization.startsWith('Bearer ')) {
            return res.status(401).json({
                mensaje: 'No tienes autorización. Inicia sesión.'
            });
        }

        const token = authorization.split(' ')[1];

        // Verificar el token
        const usuario = jwt.verify(token, process.env.JWT_SECRET);

        // Guardar los datos del usuario
        req.usuario = usuario;

        next();

    } catch (error) {
        return res.status(401).json({
            mensaje: 'Token inválido o expirado'
        });
    }
};

// Verificar administrador
const verificarAdmin = (req, res, next) => {
    if (req.usuario.rol !== 'admin') {
        return res.status(403).json({
            mensaje: 'Acceso denegado. Se requiere ser administrador.'
        });
    }

    next();
};

module.exports = {
    verificarToken,
    verificarAdmin
};
