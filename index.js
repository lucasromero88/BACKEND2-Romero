import express from 'express';
import handlebars from 'express-handlebars';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import passport from 'passport';

import usersRouter from './src/routes/user.router.js';
import viewsRouter from './src/routes/views.router.js';
import sessionRouter from './src/routes/sessions.router.js';

import connectDB from './src/config/db.js';
import initializePassport from './src/config/passport.config.js';
import MongoSingleton from './src/config/MongoSingleton.js';

import productsRouter from './src/routes/products.router.js';
import cartsRouter from './src/routes/carts.router.js';

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// uso de jwt para firmar las cooks
app.use(cookieParser(process.env.JWT_SECRET));
app.use(express.static('public'));

//passport inicialozado
initializePassport();
app.use(passport.initialize());

//handlebbars
app.engine('handlebars', handlebars.engine());
app.set('view engine', 'handlebars');
app.set('views', './src/views');


//rutas
app.use('/api/users', usersRouter);
app.use('/api/sessions', sessionRouter);    
app.use('/', viewsRouter);

app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);

const PORT = process.env.PORT || 8080
// connectDB().then(() => {

//     app.listen(PORT, () => {
//         console.log(`Servidor escuchando en el puerto ${PORT}`);
//     });
// })

const startServer = async () => {
    await MongoSingleton.getInstance();
    app.listen(PORT, () => {
        console.log(`Servidor escuchando en el puerto ${PORT}`);
    });
};

startServer();