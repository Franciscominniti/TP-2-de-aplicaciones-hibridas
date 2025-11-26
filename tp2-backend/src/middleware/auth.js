import { verifyToken } from "../utils/jwt.js";

export const requireAuth = (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: "Token requerido" });
  }

  try {
    const payload = verifyToken(token); // { id, email }
    
    if (!payload?.id) {
      return res.status(401).json({ error: "Token inválido" });
    }

    req.user = payload; 
    next();
  } catch (error) {
    return res.status(401).json({ error: "Token inválido o expirado" });
  }
};

