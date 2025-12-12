
import passport from 'passport';

export const isUserLoggedIn = passport.authenticate('current', { session: false, failureRedirect: '/api/sessions/unauthorized' });

export function checkAdmin(req, res, next) {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({ 
            status: "error",
            message: "Acceso prohibido. Se requiere rol de administrador." 
        });
    }
}