import argon2 from "argon2";

export const hashPassword = async (password) => {

    return await argon2.hash(password, {
        type: argon2.argon2id,
        memoryCost: 19456,
        timeCost: 2,
        parallelism: 1
    });

};

export const verifyPassword = async (hashedPassword, password) => {
    return await argon2.verify(hashedPassword, password);
};