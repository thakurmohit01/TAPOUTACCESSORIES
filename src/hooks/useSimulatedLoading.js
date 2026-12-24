import { useEffect, useRef, useState } from 'react';

/**
 * Provides a brief visual transition skeleton only when filter/sort dependencies
 * change after initial mount—never delaying initial paint, LCP, or prerendering.
 */
export function useSimulatedLoading(deps = [], delayMs = 220) {
  const [isLoading, setIsLoading] = useState(false);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (deps.length === 0) return;

    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, delayMs);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return isLoading;
}
