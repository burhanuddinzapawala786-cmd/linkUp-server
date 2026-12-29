import jwt from 'jsonwebtoken'

export async function createAccessAndRefereshToken(data) {
   const user_role = data.user_role ?? data.user_type;
   if(!user_role) {
        throw new Error("User role is required to create authentication tokens");
    }
   const payload = { id: data.user_id, user_role };
   const accessToken = jwt.sign(
        { ...payload, type: "access" },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: "15m" }
    );

    const refreshToken = jwt.sign(
        { ...payload, type: "refresh" },
        process.env.REFRESH_TOKEN_SECRET,
        { expiresIn: "7d" }
    );

    return { accessToken, refreshToken };
}


export function createAccessToken(refreshToken) {
    const payload = verifyRefreshToken(refreshToken);
    if(payload.type !== "refresh" || !payload.user_role) {
        throw new Error("Invalid refresh token");
    }
   const accessToken = jwt.sign(
        { id: payload.id, user_role: payload.user_role, type: "access" },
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