import { z } from "zod";
import { bookSchema, userProgressSchema } from "./schema";

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  books: {
    list: {
      method: "GET" as const,
      path: "/api/books" as const,
      responses: {
        200: z.array(bookSchema),
      },
    },
    get: {
      method: "GET" as const,
      path: "/api/books/:id" as const,
      responses: {
        200: bookSchema,
        404: errorSchemas.notFound,
      },
    },
  },
  progress: {
    get: {
      method: "GET" as const,
      path: "/api/progress/:bookId" as const,
      responses: {
        200: userProgressSchema,
        404: errorSchemas.notFound,
      },
    },
    update: {
      method: "POST" as const,
      path: "/api/progress/:bookId" as const,
      input: z.object({ currentPage: z.number() }),
      responses: {
        200: userProgressSchema,
        400: errorSchemas.validation,
      },
    },
  },
  auth: {
    login: {
      method: "POST" as const,
      path: "/api/auth/login" as const,
      input: z.object({ username: z.string(), password: z.string() }),
      responses: {
        200: z.object({ user: z.any() }),
        401: z.object({ message: z.string() }),
      },
    },
    signup: {
      method: "POST" as const,
      path: "/api/auth/signup" as const,
      input: z.object({ username: z.string(), password: z.string() }),
      responses: {
        200: z.object({ user: z.any() }),
        400: z.object({ message: z.string() }),
      },
    },
    me: {
      method: "GET" as const,
      path: "/api/auth/me" as const,
      responses: {
        200: z.any(),
        401: z.object({ message: z.string() }),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
