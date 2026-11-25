import { z } from "zod";

export const userCreateSchema = z.object({
  firstName: z.string().min(2, "First name required"),
  lastName: z.string().min(2, "Last name required"),
  email: z.string().email("Valid email required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  phone: z.string().optional(),
  roleName: z.enum([
    "SUPER_ADMIN",
    "FACTORY_MANAGER",
    "BRANCH_MANAGER",
    "BRANCH_SUPERVISOR",
  ]),
  branchId: z.string().uuid().optional().or(z.literal("")),
  factoryId: z.string().uuid().optional().or(z.literal("")),
});

export const userUpdateSchema = z.object({
  firstName: z.string().min(2).optional(),
  lastName: z.string().min(2).optional(),
  phone: z.string().optional(),
  isActive: z.boolean().optional(),
  roleName: z
    .enum([
      "SUPER_ADMIN",
      "FACTORY_MANAGER",
      "BRANCH_MANAGER",
      "BRANCH_SUPERVISOR",
    ])
    .optional(),
  branchId: z.string().uuid().optional().or(z.literal("")),
  factoryId: z.string().uuid().optional().or(z.literal("")),
});
