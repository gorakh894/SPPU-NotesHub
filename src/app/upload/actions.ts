"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { engineeringBranches, semesters } from "@/lib/data";

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
const ACCEPTED_FILE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "application/pdf",
];

const noteSchema = z.object({
  title: z.string().min(1, "Title is required."),
  class: z.enum(engineeringBranches),
  semester: z.coerce.number().min(1).max(8),
  content: z.string(),
  file: z
    .instanceof(File)
    .optional()
    .refine(
      (file) => !file || file.size <= MAX_FILE_SIZE,
      `Max file size is 50MB.`
    )
    .refine(
      (file) => !file || ACCEPTED_FILE_TYPES.includes(file.type),
      "Only .jpg, .jpeg, .png, .webp and .pdf files are accepted."
    ),
});

export async function uploadNote(formData: FormData) {
  const file = formData.get("file");
  const dataToValidate = {
    title: formData.get("title"),
    class: formData.get("class"),
    semester: formData.get("semester"),
    content: formData.get("content"),
    file: file instanceof File && file.size > 0 ? file : undefined,
  };

  const validatedFields = noteSchema.safeParse(dataToValidate);

  if (!validatedFields.success) {
    const firstError = Object.values(
      validatedFields.error.flatten().fieldErrors
    )[0]?.[0];
    return {
      error:
        firstError ||
        "Invalid data provided. Please check the form and try again.",
    };
  }

  // In a real application, you would save this data to a database.
  // For this example, we'll just log it.
  console.log("New note uploaded:", {
    title: validatedFields.data.title,
    class: validatedFields.data.class,
    semester: validatedFields.data.semester,
    content: validatedFields.data.content,
  });

  if (validatedFields.data.file) {
    const file = validatedFields.data.file;
    console.log("File details:");
    console.log("- Name:", file.name);
    console.log("- Type:", file.type);
    console.log("- Size:", file.size, "bytes");
    // Here you would typically upload the file to a storage service.
  }

  // Revalidate the home page to show the new note (if data were persisted)
  revalidatePath("/");

  // Redirect to the home page
  redirect("/");
}
