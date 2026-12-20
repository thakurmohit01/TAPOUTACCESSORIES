import { useEffect, useState } from 'react';

/**
 * Simulates a brief network skeleton delay when dependencies change
 * to provide crisp visual loading transitions on product grids.
 */
export function useSimulatedLoading(deps = [], delayMs = 320) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, delayMs);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return isLoading;
}
