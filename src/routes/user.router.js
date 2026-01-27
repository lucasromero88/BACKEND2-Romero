import { Router } from 'express';
// import { registerUser, getUsers, getUserById, updateUser, deleteUser } from '../controllers/user.controller.js'; 
import { registerUser, getUsers, getUserById, updateUser, deleteUser } from '../controllers/user.controller.js';
import { isUserLoggedIn, checkAdmin } from '../middleware/auth.js';

const usersRouter = Router();

usersRouter.get('/', isUserLoggedIn, checkAdmin, getUsers);

usersRouter.post('/', registerUser); 

usersRouter.get('/:uid', isUserLoggedIn, getUserById);

usersRouter.put('/:uid', isUserLoggedIn, updateUser);

usersRouter.delete('/:uid', isUserLoggedIn, checkAdmin, deleteUser);

export default usersRouter;