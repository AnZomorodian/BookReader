import { z } from "zod";

// We define our models using Zod directly since we're using a local JSON database
export const userSchema = z.object({
  id: z.string(),
  username: z.string(),
  password: z.string(),
});

export type User = z.infer<typeof userSchema>;

export const bookSchema = z.object({
  id: z.string(),
  title: z.string(),
  author: z.string(),
  coverUrl: z.string(),
  pdfUrl: z.string(),
  description: z.string(),
  totalPages: z.number().optional(),
});

export type Book = z.infer<typeof bookSchema>;

export const userProgressSchema = z.object({
  bookId: z.string(),
  currentPage: z.number(),
  lastRead: z.string(), // ISO date
});

export type UserProgress = z.infer<typeof userProgressSchema>;
