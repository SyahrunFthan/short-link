import { NextFunction, Request, Response } from "express";

const verifyRole = (requiredRole: [number]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { role } = req;
    if (!role) return res.sendStatus(401);

    if (!requiredRole.includes(role)) return res.status(403).json({ message: "Access Denied" });

    next();
  };
};

export default verifyRole;
