import * as authRepo from "./auth.repository.js"
import * as passwords from "../../utils/password.js"
import * as tokens from "../../utils/token.js"


export async function signUpService(data) {
    const {password}  = data;
    const existingUser = await authRepo.findByEmail(data);
    if(existingUser) {
        throw new Error("USER ALREADY EXISTS");
    }
    const hashPassword = await passwords.hashPassword(password);
    let user = {
        ...data,
        password:hashPassword
    };
    user = await authRepo.signUpRepo(user);
    const user_id = user.user_id;
    const {accessToken , refreshToken} = await tokens.createAccessAndRefereshToken(user);
    user = {
        user_id,
        accessToken,
        refreshToken
    }
    return user;
}

export async function loginService(data) {
    const {email , password} = data;
    const existingUser = await authRepo.findByEmail(data);
    if(!existingUser) throw new Error("ERROR IN LOGIN SERVICE");
    const user_id = existingUser.user_id;
    const verifyUser = await passwords.verifyPassword(existingUser.password , password);
    if(!verifyUser) throw new Error("Invalid credentials");
    
    const {accessToken , refereshToken} = await tokens.createAccessAndRefereshToken(existingUser);
    let user = {
        user_id,
        accessToken,
        refereshToken
    }
    return user;
}

