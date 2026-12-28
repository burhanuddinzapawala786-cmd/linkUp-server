import * as authService from "./auth.service.js";
import * as tokens from "../../utils/token.js"


export async function signUp(req,res,next) {
   try{
     const user = await authService.signUpService(req.body);
     return res.status(200).json({
        message:"User created",
        user:user
     })
   }catch(err) {
        next(err);
   }

}

export async function login(req,res,next) {
     try{
     const user = await authService.loginService(req.body);
     
     return res.status(200).json({
        message:"User loggedIn",
        user:user
     })
   }catch(err) {
    next(err);
   }
}

export async function renewAccess(req,res,next) {
    try{
        const refreshToken = req.cookies.refreshToken;
    if(!refreshToken) {
        throw new Error("NO referesh token for renewing");
    }


    const accessToken = tokens.createAccessToken(req.body);
    req.user.accessToken = accessToken;
    return res.status(200).json({
        accessToken:accessToken
    })
    }catch(err) {
        next(err);
    }
}