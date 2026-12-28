import jwt from 'jsonwebtoken'

export async function createAccessAndRefereshToken(data) {
   const accessToken = jwt.sign(
        { id: data.user_id, type: "access" },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: "15m" }
    );

    const refreshToken = jwt.sign(
        { id: data.user_id, type: "refresh" },
        process.env.REFRESH_TOKEN_SECRET,
        { expiresIn: "7d" }
    );

    return { accessToken, refreshToken };
}


export async function createAccessToken(data) {

    
    const result = verifyRefreshToken(data.refreshToken);
    if(!result) throw new Error("Please login again");


   const accessToken = jwt.sign(
        { id: data.user_id, type: "access" },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: "15m" }
    );

    return accessToken;

}


export const verifyAccessToken = (token) => {
    return jwt.verify(
        token,
        process.env.ACCESS_TOKEN_SECRET
    );
};

export const verifyRefreshToken = (token) => {
    return jwt.verify(
        token,
        process.env.REFRESH_TOKEN_SECRET
    );
};