import jwt from 'jsonwebtoken';

export function generateToken(user){
    const Token = jwt.sign(

        {id: user._id, email: user.email, role: user.role},
        process.env.JWT_SECRET,{expiresIn: '1h'}
    )
    return Token;
}