

import UserDAO from '../daos/User.dao.js';
import UserRepository from '../repositories/User.repository.js';
import CartDAO from '../daos/Cart.dao.js';
import { passwordTokenModel } from '../models/PasswordToken.js';
import { sendRecoveryEmail } from '../services/mailing.service.js';
import { generateToken } from '../utils/jwt.js'; // Ajusta la ruta si es necesario
import crypto from 'crypto';
import bcrypt from 'bcrypt';

const userDAO = new UserDAO();
const userService = new UserRepository(userDAO);
const cartDAO = new CartDAO();

export async function loginUser(req, res) {
    const { email, password } = req.body;
    
   
    const user = await userService.getUser(email);
    
    if (!user || !bcrypt.compareSync(password, user.password)) {
        return res.redirect('/login?error=InvalidCredentials');
    }

    const token = generateToken(user);
    res.cookie('currentUser', token, { signed: true, httpOnly: true });
    res.redirect('/current');
}

export function logoutUser(req, res) {
    res.clearCookie('currentUser'); 
    res.redirect('/login');
}

export async function registerUser(req, res) {
    try {
        const { first_name, last_name, email, age, password } = req.body;

        const exists = await userService.getUser(email);
        if (exists) {
            return res.redirect('/register?error=EmailAlreadyExists');
        }
        
        const hashedPass = bcrypt.hashSync(password, 10); 
        
        
        const newCart = await cartDAO.create({});
        
        
        const newUser = await userService.createUser({
            first_name, 
            last_name, 
            email, 
            age, 
            password: hashedPass,
            cart: newCart._id 
        });

        const token = generateToken(newUser);
        res.cookie('currentUser', token, { signed: true, httpOnly: true });
        res.redirect('/current');
    } catch (error) {
        res.status(500).send({ status: "error", message: error.message });
    }
}

export async function getUsers(req, res) {
    try {
        const users = await userDAO.getAll(); 
        res.status(200).json({ status: "success", payload: users });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
}

export async function getUserById(req, res) {
    try {
        const user = await userService.getUserById(req.params.uid);
        if (!user) {
            return res.status(404).json({ status: "error", message: "Usuario no encontrado" });
        }
        res.status(200).json({ status: "success", payload: user });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
}

export async function requestPasswordReset(req, res) {
    const { email } = req.body;
    const user = await userService.getUser(email);
    if (!user) return res.status(404).send("El correo no está registrado");

    const token = crypto.randomBytes(20).toString('hex');
    await passwordTokenModel.create({ userId: user._id, token });

    const resetLink = `http://localhost:8080/reset-password?token=${token}`;
    await sendRecoveryEmail(email, resetLink);

    res.send("Correo de recuperación enviado. Revisa tu bandeja de entrada.");
}

export async function resetPassword(req, res) {
    const { token, password } = req.body;
    const tokenData = await passwordTokenModel.findOne({ token });

    if (!tokenData) {
        return res.render('resetPassword', { error: 'El enlace es inválido o ha expirado.' });
    }

    const user = await userService.getUserById(tokenData.userId);
    
    if (bcrypt.compareSync(password, user.password)) {
        return res.render('resetPassword', { token, error: 'No puedes usar la misma contraseña anterior.' });
    }

    const hashedPass = bcrypt.hashSync(password, 10);
    await userDAO.update(user._id, { password: hashedPass });
    await passwordTokenModel.deleteOne({ _id: tokenData._id });

    res.redirect('/login?message=Contraseña actualizada con éxito');
}
export async function updateUser(req, res) {
    try {
        const { uid } = req.params;
        const updates = req.body;
        
       
        delete updates.role;
        delete updates.password;

        const updatedUser = await userDAO.update(uid, updates);
        
        if (!updatedUser) {
            return res.status(404).json({ status: "error", message: "Usuario no encontrado" });
        }
        res.status(200).json({ status: "success", payload: updatedUser });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
}

export async function deleteUser(req, res) {
    try {
        const { uid } = req.params;
        const deletedUser = await userDAO.delete(uid);
        
        if (!deletedUser) {
            return res.status(404).json({ status: "error", message: "Usuario no encontrado" });
        }
        res.status(200).json({ status: "success", message: "Usuario eliminado con éxito" });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
}