import z from "zod";

export const UserFormValidation = z.object({
  name: z
    .string()
    .min(3, "name must be at least 3 characters.")
    .max(50, "name must be at most 50 characters.")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "name can only contain letters, numbers, and underscores.",
    ),

  email: z.string().email("Invalid email address"),
  phone: z.string().refine((phone) => /^\+?[1-9]\d{1,15}$/.test(phone),
   "Invalid phone number")
});

