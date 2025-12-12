import mongoose from "mongoose";
import passport from "passport";

const userSchema = new mongoose.Schema({
    first_name: {
        type: String,
        required: true
    },
    last_name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    age: {
        type: Number,
    },
    password: {
        type: String,
        required: true,
    },
    cart: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Carts'
    },
    role: {
        type: String, required:true, default: 'user'

    }


})

userSchema.pre('findOne', function() {
    this.populate('cart');
})



export default mongoose.model('Users', userSchema)