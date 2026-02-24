import * as z from "zod";
import { MAX_FILE_SIZE, ACCEPTED_IMAGE_TYPES } from "@/config/constants";

export const loginSchema = z.object({
  email: z.email({ message: "Invalid email" }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters" }),
});
export type LoginSchemaType = z.infer<typeof loginSchema>;

export const accountFormSchema = z
  .object({
    name: z.string().min(1, { message: "Name is required" }),
    email: z.email({ message: "Invalid email" }),
    oldPassword: z.string().min(6, { message: "Old password is required" }),
    password: z
      .string()
      .min(6, { message: "Password must be at least 6 characters" }),
    confirmPassword: z.string(),
    dateOfBirth: z.string().refine(
      (val) => {
        const date = new Date(val);
        const now = new Date();
        return (
          !isNaN(date.getTime()) &&
          date < now &&
          now.getFullYear() - date.getFullYear() >= 13
        );
      },
      { message: "You must be at least 13 years old" }
    ),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type AccountFormSchemaType = z.infer<typeof accountFormSchema>;

export const userSchema = z.object({
  username: z.string().min(1, { message: "Name is required" }),
  email: z.email({ message: "Invalid email" }),
  role: z.string().min(1, { message: "Please pick a role" }),
  companyId: z.string().min(1, { message: "Please pick a company" }),
  dateOfBirth: z.string().refine(
    (val) => {
      const date = new Date(val);
      const now = new Date();
      return (
        !isNaN(date.getTime()) &&
        date < now &&
        now.getFullYear() - date.getFullYear() >= 13
      );
    },
    { message: "Must be at least 13 years old" }
  ),
  active: z.string().min(1, { message: "Please pick a status" }),
});

export type UserSchemaType = z.infer<typeof userSchema>;

export const companySchema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  address: z.string({ message: "Invalid address" }),
  avatar: z
    .any()
    .optional()
    .refine((file) => file === undefined || file instanceof File, {
      message: "Please choose a file",
    })
    .refine(
      (file) =>
        file === undefined ||
        (file instanceof File && file.size <= MAX_FILE_SIZE),
      { message: "Image is too big" }
    )
    .refine(
      (file) =>
        file === undefined ||
        (file instanceof File && ACCEPTED_IMAGE_TYPES.includes(file.type)),
      {
        message: "Invalid file format (only jpg, png, webp).",
      }
    ),
  maxUser: z.string().refine((val) => !isNaN(Number(val)) && Number(val) >= 1, {
    message: "Must be at least 1 user",
  }),
  expiredAt: z.string().min(1, { message: "Expired date required" }),

  active: z.string().min(1, { message: "Please pick a status" }),
});

export type CompanySchemaType = z.infer<typeof companySchema>;

export const topicSchema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
});

export type TopicSchemaType = z.infer<typeof topicSchema>;

export const tagSchema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
});

export type TagSchemaType = z.infer<typeof tagSchema>;

export const postSchema = z.object({
  title: z.string().min(1, { message: "Name is required" }),
  content: z
    .string()
    .min(1, "Content is required")
    .refine((val) => val !== "<p></p>", "Content is required!"),

  topic: z.string().min(1, { message: "Please pick a topic" }),
  status: z.string().min(1, { message: "Please pick a status" }),
  tags: z.array(z.string()).min(1, "At least one tag is required"),
});

export type PostSchemaType = z.infer<typeof postSchema>;
