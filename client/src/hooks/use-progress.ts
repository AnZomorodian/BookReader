import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

export function useProgress(bookId: string) {
  return useQuery({
    queryKey: [api.progress.get.path, bookId],
    queryFn: async () => {
      const url = buildUrl(api.progress.get.path, { bookId });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch progress");
      const data = await res.json();
      const parsed = api.progress.get.responses[200].safeParse(data);
      if (!parsed.success) {
        console.error("[Zod] progress.get validation failed:", parsed.error.format());
        throw parsed.error;
      }
      return parsed.data;
    },
    enabled: !!bookId,
  });
}

export function useUpdateProgress() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ bookId, currentPage }: { bookId: string; currentPage: number }) => {
      const url = buildUrl(api.progress.update.path, { bookId });
      const payload = { currentPage };
      
      const res = await fetch(url, {
        method: api.progress.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.progress.update.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to update progress");
      }
      
      const data = await res.json();
      return api.progress.update.responses[200].parse(data);
    },
    onSuccess: (data, variables) => {
      // Optimistically update the cache for this specific book's progress
      queryClient.setQueryData(
        [api.progress.get.path, variables.bookId], 
        data
      );
    },
  });
}
