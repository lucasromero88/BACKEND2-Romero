import mongoose from "mongoose";

export default async function connectDB() {
    await mongoose.connect(process.env.MONGO_URL, {
        dbName: process.env.MONGO_DB_NAME,
    })
    console.log('Conectado correctamente a la base de datos');
}