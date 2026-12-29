
import * as tokens from "../utils/token.js";

export async function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Access token required"
      });
    }

    const token = authHeader.split(" ")[1];
    const decoded = tokens.verifyAccessToken(token);
    
    if (!decoded || decoded.type !== "access" || !decoded.user_role) {
      return res.status(401).json({
        message: "Invalid token type"
      });
    }
    req.user = {
      id: decoded.id,
      user_role: decoded.user_role
    };

    next();

  } catch (err) {
    next(err);
  }
}
