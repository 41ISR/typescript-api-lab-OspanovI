// src/hooks/useApi.ts
import { useState, useEffect } from "react";
import { ApiError } from "../api/client";

interface UseApiOptions<T> {
  fetchFn: (signal?: AbortSignal) => Promise<T>;
  dependencies?: unknown[];
}

interface UseApiResult<T> {
  data: T | null;
  isLoading: boolean;
  error: ApiError | null;
}

export function useApi<T>({
  fetchFn,
  dependencies = [],
}: UseApiOptions<T>): UseApiResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<ApiError | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let isMounted = true;

    setIsLoading(true);
    setError(null);

    fetchFn(controller.signal)
      .then((result) => {
        if (isMounted) {
          setData(result);
        }
      })
      .catch((err) => {
        if (isMounted && err.name !== "AbortError") {
          setError(
            err instanceof ApiError ? err : new ApiError(0, String(err)),
          );
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  return { data, isLoading, error };
}
