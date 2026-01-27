import  { Router } from 'express';
import { loginUser, registerUser, logoutUser } from '../controllers/user.controller.js';
import passport from 'passport';
import User from '../models/User.js';

const router = Router();

router.get('/', (req, res) => res.render('login'));
router.get('/login', (req, res) => res.render('login'));
router.post('/login', loginUser);


router.get('/forgot-password', (req, res) => res.render('forgotPassword'));


router.get('/reset-password', (req, res) => {
    const { token } = req.query;
    res.render('resetPassword', { token });
});

router.get('/register', (req, res) => res.render('register'));
router.post('/register', registerUser);

router.get('/logout', logoutUser);

router.get('/failureLogin', (req, res) => res.render('login', { error: req.query.error }));

router.get('/current', 
    passport.authenticate('current', { 
        session: false, 
        failureRedirect: '/login?error=401' 
    }), 
    async (req, res) => {
      
        const user = await User.findById(req.user.id).lean(); 
        
        res.render('current', { user });
    }
);

export default router;