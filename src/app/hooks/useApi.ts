"use client";

import { useCallback, useEffect, useState } from "react";

interface UseApiOptions {
  immediate?: boolean;
}

export const useApi = <T>(
  apiFunc: (...args: any[]) => Promise<any>,
  options: UseApiOptions = { immediate: true }
) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(
    async (...args: any[]) => {
      setLoading(true);
      setError(null);

      try {
        const response = await apiFunc(...args);
        setData(response.data.data);
        return { success: true, data: response.data.data };
      } catch (err: any) {
        const errorMessage = err.response?.data?.message || "An error occurred";
        setError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [apiFunc]
  );

  useEffect(() => {
    if (options.immediate) {
      execute();
    }
  }, [execute, options.immediate]);

  const reset = () => {
    setData(null);
    setError(null);
    setLoading(false);
  };

  return {
    data,
    loading,
    error,
    execute,
    reset,
  };
};
