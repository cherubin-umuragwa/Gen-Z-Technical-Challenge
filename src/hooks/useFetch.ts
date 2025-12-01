/**
 * useFetch Hook
 * 
 * A custom hook for handling async fetch operations with loading and error states.
 * Provides a clean API for making HTTP requests from components.
 * 
 * @returns { data, loading, error, executeFetch } - Fetch state and execution function
 */

import { useState, useCallback } from 'react';

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

interface UseFetchReturn<T> extends FetchState<T> {
  executeFetch: (url: string, options?: RequestInit) => Promise<void>;
}

export const useFetch = <T = any>(): UseFetchReturn<T> => {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const executeFetch = useCallback(async (url: string, options?: RequestInit) => {
    setState({ data: null, loading: true, error: null });

    try {
      const response = await fetch(url, options);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setState({ data, loading: false, error: null });
    } catch (err) {
      setState({
        data: null,
        loading: false,
        error: err instanceof Error ? err.message : 'An error occurred',
      });
    }
  }, []);

  return { ...state, executeFetch };
};
