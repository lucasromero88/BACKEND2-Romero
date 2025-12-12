import User from '../models/User.js';
import bcrypt from 'bcrypt';
import { generateToken } from '../utils/jwt.js';
import Carts from '../models/Carts.js'; 

export async function loginUser(req, res) {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email });
    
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
    const { first_name, last_name, email, age, password } = req.body;

    if (await User.findOne({ email })) {
        return res.redirect('/register?error=EmailAlreadyExists');
    }
    
    const hashedPass = bcrypt.hashSync(password, 10); 
    
    const newCart = await Carts.create({});
    
    const newUser = await User.create({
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
}

export async function getUsers(req, res) {
    try {
        const users = await User.find().select('-password').lean(); 
        res.status(200).json({ status: "success", payload: users });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
}

export async function getUserById(req, res) {
    try {
        const user = await User.findById(req.params.uid).select('-password').lean();
        if (!user) {
            return res.status(404).json({ status: "error", message: "Usuario no encontrado" });
        }
        res.status(200).json({ status: "success", payload: user });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
}

export async function updateUser(req, res) {
    try {
        const { uid } = req.params;
        const updates = req.body;
        
        delete updates.role;
        delete updates.password;

        const updatedUser = await User.findByIdAndUpdate(uid, updates, { new: true }).select('-password').lean();
        
        if (!updatedUser) {
            return res.status(404).json({ status: "error", message: "Usuario no encontrado para actualizar" });
        }
        res.status(200).json({ status: "success", payload: updatedUser });

    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
}

export async function deleteUser(req, res) {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.uid);
        if (!deletedUser) {
            return res.status(404).json({ status: "error", message: "Usuario no encontrado para eliminar" });
        }
        res.status(200).json({ status: "success", message: "Usuario eliminado con éxito" });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
}