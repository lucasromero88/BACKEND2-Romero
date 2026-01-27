import mongoose from 'mongoose';

const ticketSchema = new mongoose.Schema({
    code: { 
        type: String, 
        unique: true, 
        required: true, 
        default: () => Math.random().toString(36).substring(2, 9).toUpperCase() 
    },
    purchase_datetime: { type: Date, default: Date.now },
    amount: { type: Number, required: true },
    purchaser: { type: String, required: true } 
});

export const ticketModel = mongoose.model('Tickets', ticketSchema);