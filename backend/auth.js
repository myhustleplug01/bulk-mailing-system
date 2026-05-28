const jwt = require('jsonwebtoken')

const SECRET = 'SUPER_SECRET_KEY'

function generateToken(user) {

  return jwt.sign(

    {
      id: user.id,
      email: user.email
    },

    SECRET,

    {
      expiresIn: '7d'
    }

  )

}

function verifyToken(req, res, next) {

  const authHeader =
    req.headers.authorization

  if (!authHeader) {

    return res.status(401).json({

      success: false,

      message: 'No token'

    })

  }

  const token =
    authHeader.split(' ')[1]

  try {

    const decoded =
      jwt.verify(token, SECRET)

    req.user = decoded

    next()

  } catch (error) {

    return res.status(401).json({

      success: false,

      message: 'Invalid token'

    })

  }

}

module.exports = {

  generateToken,

  verifyToken

}