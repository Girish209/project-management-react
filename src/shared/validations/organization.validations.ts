import { z } from "zod";

export const organizationRegisterSchema = z.object({
  name: z
    .string()
    .min(3, "Name must contain atleast 3 characters")
    .max(255, "Name must be less than 255 characters"),
  slug: z
    .string()
    .min(3, "Slug must contain atleast 3 characters")
    .max(255, "Slug must be less than 255 characters"),
  logo_path: z.string().max(255, "Logo path must be less than 255 characters"),
  timezone: z.string(),
  
});

export type organizationRegisterData = z.infer<typeof organizationRegisterSchema>;