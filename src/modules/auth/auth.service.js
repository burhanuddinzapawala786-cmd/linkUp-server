import * as authRepo from "./auth.repository.js"
import * as passwords from "../../utils/password.js"
import * as tokens from "../../utils/token.js"


export async function signUpService(data , ip) {
    const {password}  = data;
    const existingUser = await authRepo.findByEmail(data.email);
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
    
    const newSession = await authRepo.createSession({refreshToken , ip , user_id})
    const session_id = newSession.session_id;
    user = {
        session_id,
        user_id,
        accessToken,
        refreshToken
    }
    return user;
}

export async function loginService(data , ip) {
    const {email , password} = data;
    const existingUser = await authRepo.findByEmail(data.email);
    if(!existingUser) throw new Error("ERROR IN LOGIN SERVICE");
    const user_id = existingUser.user_id;
    const verifyUser = await passwords.verifyPassword(existingUser.password , password);
    if(!verifyUser) throw new Error("Invalid credentials");
    
    const {accessToken , refreshToken} = await tokens.createAccessAndRefereshToken(existingUser);
    const newSession = await authRepo.createSession({refreshToken , ip,user_id})
    const session_id = newSession.session_id;
    let user = {
        session_id,
        user_id,
        accessToken,
        refreshToken
    }
    return user;
}


export async function logout(refreshToken) {
    if(!refreshToken) {
        throw new Error("Refresh token is required");
    }
    const verifyRefresh = tokens.verifyRefreshToken(data.refreshToken);
    if(!verifyRefresh || verifyRefresh.type !== "refresh") {
        throw new Error("Invalid refresh token");
    }
    const user_id = verifyRefresh.id;
    const session = await authRepo.findSession({
        refreshToken: data.refreshToken,
        user_id
    });
    if(!session) {
        throw new Error("No session")
    }
    const result = await authRepo.inValidateOneSession({
        refreshToken: data.refreshToken
    });
    return result;
}

export async function logoutAll(data) {
    if(!data.refreshToken) {
        throw new Error("provide refresh token , from logout all service")
    }
    const verifyRefresh = tokens.verifyRefreshToken(data.refreshToken);
    if(!verifyRefresh || verifyRefresh.type !== "refresh") {
        throw new Error("Invalid refresh token");
    }
    const user_id = verifyRefresh.id;
    const session = await authRepo.findSession({
        refreshToken: data.refreshToken,
        user_id
    });
    if(!session) {
        throw new Error("No session")
    }
    const result = await authRepo.inValidateAllSession({ user_id });
    return result;
}