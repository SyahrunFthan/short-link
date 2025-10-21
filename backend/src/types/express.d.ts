import "express-serve-static-core";
import { UserInstance } from "models/user.model";

declare module "express-serve-static-core" {
  interface Request {
    user?: UserInstance;
    role?: number;
  }
}

export {};
