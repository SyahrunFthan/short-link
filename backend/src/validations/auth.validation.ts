import { z } from "zod";

export const authSchema = z.object({
  email: z
    .string()
    .email({ message: "auth.is_email" })
    .nonempty({ message: "auth.required_email" }),
  password: z.string().nonempty({ message: "auth.required_password" }),
});
