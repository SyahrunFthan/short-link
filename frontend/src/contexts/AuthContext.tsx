import { getItem } from "@/helpers/storage";
import type { AuthCtx } from "@/models/auth";
import type { User } from "@/models/user";
import React, { createContext, useState } from "react";

const AuthContext = createContext<AuthCtx>({
  user: null,
  setUser: () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const profile = getItem("auth");
    return profile?.user ?? null;
  });

  return <AuthContext.Provider value={{ user, setUser }}>{children}</AuthContext.Provider>;
};

export default AuthContext;
