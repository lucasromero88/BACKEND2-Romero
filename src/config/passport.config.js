import passport from "passport";
import jwt from "passport-jwt";
import User from "../models/User.js";

const JWTStrategy = jwt.Strategy;
const ExtractJWT = jwt.ExtractJwt;

const cookieExtractor = req => {
    let Token = null
    if (req && req.signedCookies) {
        Token = req.signedCookies['currentUser']
    }return Token;
}

const initializePassport = () => {
    passport.use('current', new JWTStrategy({
        jwtFromRequest: ExtractJWT.fromExtractors([cookieExtractor]),
        secretOrKey: process.env.JWT_SECRET
    }, async (jwt_payload, done) => {
        try {

        return done(null, jwt_payload);
    }catch (error) {
        console.log('error de validacion de token', error);
    }
}
))
}

export default initializePassport;