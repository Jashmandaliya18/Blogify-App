const JWT = require('jsonwebtoken')
const secret = process.env.JWT_SECRET

function generateTokenForUser(user) {
    const payload = {
        _id: user._id,
        email: user.email,
        profilePhotoURL: user.profilePhotoURL,
        role: user.role
    }
    const token = JWT.sign(payload, secret);
    return token;
}

function validateUserToken(token) {
    const payload = JWT.verify(token, secret);
    return payload;
}

module.exports = { generateTokenForUser, validateUserToken };