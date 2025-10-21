import { RequestHandler } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { UserInstance } from "models/user.model";

export interface MyJwtPayload extends JwtPayload {
  user: UserInstance;
}

const verifyToken: RequestHandler = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.sendStatus(401);

  try {
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN!) as MyJwtPayload;
    req.user = decoded.user;
    req.role = decoded.user.role_access;

    next();
  } catch (error) {
    return res.sendStatus(403);
  }
};

export default verifyToken;
