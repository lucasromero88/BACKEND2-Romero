import mongoose from "mongoose";

export default class MongoSingleton {
    static #instance; 

    constructor() {
       
    }

    static async getInstance() {
        if (this.#instance) {
            console.log("Ya existe una conexión abierta. Reutilizando instancia.");
            return this.#instance;
        }

        try {
            
            this.#instance = await mongoose.connect(process.env.MONGO_URL, {
                dbName: process.env.DB_NAME // 
            });
            console.log("Conexión a MongoDB establecida exitosamente (Singleton)");
            return this.#instance;
        } catch (error) {
            console.error("Error al conectar a MongoDB:", error);
            process.exit(1); 
        }
    }
}