const { validateUserToken } = require("../services/auth.js");

function checkForAuthetication(cookieName) {
    return (req, res, next) => {
        const tokenFromCookie = req.cookies[cookieName]
        if (!tokenFromCookie) {
            return next();
        }
        try {
            const payload = validateUserToken(tokenFromCookie);
            req.user = payload;
        } catch (error) {

        }
        return next();
    }
}
module.exports = { checkForAuthetication };