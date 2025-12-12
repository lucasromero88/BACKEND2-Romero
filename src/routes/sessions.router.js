import { Router } from 'express';
import passport from 'passport';

const sessionsRouter = Router();

sessionsRouter.get('/current', 
  
    passport.authenticate('current', { 
        session: false, 
        failureRedirect: '/api/sessions/unauthorized' 
    }), 
    (req, res) => {
        res.status(200).json({ 
            status: "success",
            user: req.user 
        });
    }
);

sessionsRouter.get('/unauthorized', (req, res) => {
    res.status(401).json({ 
        status: "error",
        message: "Token JWT inválido o inexistente. Acceso no autorizado."
    });
});

export default sessionsRouter;