import { z } from "zod";

export const passwordRequirements = z
  .string()
  .min(8, "user.password.min")
  .nonempty("auth.required_password")
  .refine((val) => /[A-Z]/.test(val), {
    message: "user.password.upper_case",
  })
  .refine((val) => /[a-z]/.test(val), {
    message: "user.password.lower_case",
  })
  .refine((val) => /\d/.test(val), {
    message: "user.password.number",
  })
  .refine((val) => /[!@#$%^&*(),.?":{}|<>]/.test(val), {
    message: "user.password.symbol",
  });
