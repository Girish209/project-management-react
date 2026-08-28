import { z } from "zod";

const projectName = z
  .string()
  .trim()
  .min(1, "Project name is required")
  .max(255, "Project name must be less than 255 characters");

const projectKey = z
  .string()
  .trim()
  .min(1, "Project key is required")
  .max(255, "Project key must be less than 255 characters");

const projectDescription = z.string().trim().nullable();

const projectStartDate = z
  .string()
  .min(1, "Start date is required")
  .refine((value) => value >= new Date().toISOString().slice(0, 10), {
    message: "Start date cannot be in the past",
  });

const projectEndDate = z.string().min(1, "End date is required");

const dateRange = <T extends { start_date?: string; end_date?: string }>(
  schema: z.ZodType<T>,
) =>
  schema.refine(
    (values) =>
      !values.start_date ||
      !values.end_date ||
      values.end_date > values.start_date,
    {
      message: "End date must be after the start date",
      path: ["end_date"],
    },
  );

export const createProjectSchema = dateRange(
  z.object({
    name: projectName,
    key: projectKey,
    description: projectDescription,
    start_date: projectStartDate,
    end_date: projectEndDate,
    owner_member_id: z
      .string()
      .nullable()
      .optional(),
  }),
);

export const updateProjectSchema = dateRange(
  z.object({
    name: projectName.optional(),
    key: projectKey.optional(),
    description: projectDescription.optional(),
    start_date: projectStartDate.optional(),
    end_date: projectEndDate.optional(),
    status: z
      .enum(["planning", "active", "on_hold", "completed", "archived"])
      .optional(),
  }),
);

export type CreateProjectValidation = z.infer<typeof createProjectSchema>;
export type UpdateProjectValidation = z.infer<typeof updateProjectSchema>;
