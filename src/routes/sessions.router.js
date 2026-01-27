import { Router } from 'express';
import passport from 'passport';

import { requestPasswordReset, resetPassword } from '../controllers/user.controller.js';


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

sessionsRouter.post('/request-reset', requestPasswordReset);
sessionsRouter.post('/reset-password', resetPassword);

sessionsRouter.get('/unauthorized', (req, res) => {
    res.status(401).json({ 
        status: "error",
        message: "Token JWT inválido o inexistente. Acceso no autorizado."
    });
});

export default sessionsRouter;