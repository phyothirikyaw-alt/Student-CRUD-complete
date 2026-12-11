import { z } from "zod";

export const studentSchema = z.object({
  name: z.string().trim().min(2, "Name must have at least 2 characters"),
  email: z.string().trim().email("Enter a valid email address"),
  phone: z.string().trim().regex(/^\+?[0-9]{7,15}$/, "Enter 7–15 digits, optionally starting with +"),
  course: z.string().trim().min(1, "Course is required"),
});

export type StudentFormData = z.infer<typeof studentSchema>;
export const studentRecordSchema = studentSchema.extend({ id: z.string().min(1) });
export const studentListSchema = z.array(studentRecordSchema);
export type Student = z.infer<typeof studentRecordSchema>;
