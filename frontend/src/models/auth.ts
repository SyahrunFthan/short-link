import type { Dispatch, SetStateAction } from "react";
import type { User } from "./user";

export interface AuthCtx {
  user: User | null;
  setUser: Dispatch<SetStateAction<User | null>>;
}

export interface AuthForm {
  email: string;
  password: string;
}
