import z from "zod";

export const MAX_SIZE = 5 * 1024 * 1024;
export const ALLOWED_TYPES = ["image/jpeg", "image/png"];

export const formSchema = z.object({
  avatar: z
    .file({ message: "Please upload an avatar." })
    .mime(ALLOWED_TYPES, { message: "Invalid file. Please upload JPG or PNG." })
    .max(MAX_SIZE, {
      message: "File too large. Please upload a photo under 5MB.",
    })
    .nullable()
    .refine((v) => v !== null, { message: "Please upload an avatar." }),
  fullName: z
    .string()
    .trim()
    .min(1, { message: "Please enter your full name." }),
  email: z.email({ message: "Please enter a valid email address." }),
  username: z
    .string()
    .trim()
    .startsWith("@", "Must start with @.")
    .regex(
      /^@[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i,
      "Invalid GitHub username format.",
    ),
});

export type FormValues = z.infer<typeof formSchema>;

export type FormInput = z.input<typeof formSchema>;
