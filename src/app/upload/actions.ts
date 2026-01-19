"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

const noteSchema = z.object({
  title: z.string().min(5),
  class: z.string().min(2),
  content: z.string().min(20),
});

export async function uploadNote(formData: FormData) {
  const validatedFields = noteSchema.safeParse({
    title: formData.get("title"),
    class: formData.get("class"),
    content: formData.get("content"),
  });

  if (!validatedFields.success) {
    return {
      error: "Invalid data provided. Please check the form and try again.",
    };
  }
  
  // In a real application, you would save this data to a database.
  // For this example, we'll just log it.
  console.log("New note uploaded:", validatedFields.data);

  // Revalidate the home page to show the new note (if data were persisted)
  revalidatePath("/");

  // Redirect to the home page
  redirect("/");
}
