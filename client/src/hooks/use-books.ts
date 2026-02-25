import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

export function useBooks() {
  return useQuery({
    queryKey: [api.books.list.path],
    queryFn: async () => {
      const res = await fetch(api.books.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch books");
      const data = await res.json();
      const parsed = api.books.list.responses[200].safeParse(data);
      if (!parsed.success) {
        console.error("[Zod] books.list validation failed:", parsed.error.format());
        throw parsed.error;
      }
      return parsed.data;
    },
  });
}

export function useBook(id: string) {
  return useQuery({
    queryKey: [api.books.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.books.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch book");
      const data = await res.json();
      const parsed = api.books.get.responses[200].safeParse(data);
      if (!parsed.success) {
        console.error("[Zod] books.get validation failed:", parsed.error.format());
        throw parsed.error;
      }
      return parsed.data;
    },
    enabled: !!id,
  });
}
