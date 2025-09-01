"use server";

import { z } from 'zod';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  message: z.string().optional(),
});

export async function submitContactForm(data: z.infer<typeof formSchema>) {
    console.log("New contact form submission:", data);
    // Here you would typically save to a database or send an email
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { success: true, message: "Thank you for your interest!" };
}
