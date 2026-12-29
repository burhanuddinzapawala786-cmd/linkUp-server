import * as authService from "./auth.service.js";
import * as tokens from "../../utils/token.js"
import * as authRepo from "./auth.repository.js"

const refreshCookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60 * 1000
};

function clearRefreshCookie(res) {
    res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/"
    });
}

export async function signUp(req,res,next) {
   try{
     const user = await authService.signUpService(req.body , req.ip);
     res.cookie("refreshToken", user.refreshToken, refreshCookieOptions);
     const { refreshToken, ...userResponse } = user;
     return res.status(200).json({
        message:"User created",
        user:userResponse
     })
   }catch(err) {
        next(err);
   }

}

export async function login(req,res,next) {
     try{
     const user = await authService.loginService(req.body , req.ip);
     res.cookie("refreshToken", user.refreshToken, refreshCookieOptions);
     const { refreshToken, ...userResponse } = user;
     return res.status(200).json({
        message:"User loggedIn",
        user:userResponse
     })
   }catch(err) {
    next(err);
   }
}

export async function renewAccess(req,res,next) {
    try{
       const refreshToken = req.cookies?.refreshToken;
       if(!refreshToken) {
           return res.status(401).json({ message: "Please login again" });
       }
       const payload = tokens.verifyRefreshToken(refreshToken);
       const sessionExists = await authRepo.findSession({
           refreshToken,
           user_id: payload.id
       });
       if(!sessionExists) {
           return res.status(401).json({ message: "No active session" });
       }
       const accessToken = tokens.createAccessToken(refreshToken);
       return res.status(200).json({ accessToken });
    }catch(err) {
        next(err);
    }
}

export async function logout(req,res,next) {
   try{
    const refreshToken = req.cookies?.refreshToken;
    if(!refreshToken) {
       return res.status(401).json({ message: "No active session" });
    }
    await authService.logout( refreshToken , req.ip);
    clearRefreshCookie(res);
    return res.status(200).json({
        message:"LoggedOut"
    })
   }catch(err) {
    next(err)
   }
}

export async function logoutAll(req,res,next) {
    try{
     const refreshToken = req.cookies?.refreshToken;
     if(!refreshToken) {
         return res.status(401).json({ message: "No active session" });
     }
     await authService.logoutAll( refreshToken , req.ip);
     clearRefreshCookie(res);
    return res.status(200).json({
        message:"LoggedOut from all devices"
    })
    }catch(err) {
       next(err)
    }
}