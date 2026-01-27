
import passport from 'passport';

export const isUserLoggedIn = passport.authenticate('current', { session: false, failureRedirect: '/api/sessions/unauthorized' });

export function checkAdmin(req, res, next) {
    if (req.user && req.user.role === 'admin') {
        return next();
    }
    res.status(403).json({ status: "error", message: "Acceso denegado: Se requiere rol de Admin" });
}


export function checkUser(req, res, next) {
    if (req.user && req.user.role === 'user') {
        return next();
    }
    res.status(403).json({ status: "error", message: "Acceso denegado: Solo los usuarios pueden realizar esta acción" });
}