import { z } from "zod";

export const storeUser = z.object({
  email: z
    .string()
    .email({ message: "auth.is_email" })
    .nonempty({ message: "auth.required_email" }),
  username: z.string().nonempty({ message: "auth.required_username" }),
  role_access: z.number().min(0, { message: "auth.required_role_access" }),
});

export const updateUser = z.object({
  email: z
    .string()
    .email({ message: "auth.is_email" })
    .nonempty({ message: "auth.required_email" }),
  username: z.string().nonempty({ message: "auth.required_username" }),
  role_access: z.number().min(0, { message: "auth.required_role_access" }),
  is_active: z.boolean(),
});
