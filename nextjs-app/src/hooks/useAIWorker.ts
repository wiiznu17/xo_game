import { useEffect, useRef, useCallback, useState } from 'react';

export function useAIWorker() {
  const workerRef = useRef<Worker | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  useEffect(() => {
    // Initialize the worker only on the client side
    workerRef.current = new Worker(new URL('../workers/mcts.worker.ts', import.meta.url));
    return () => {
      workerRef.current?.terminate();
    };
  }, []);

  const calculateMove = useCallback((
    board: (string | null)[],
    size: number,
    currentPlayer: string,
    iterations: number = 2000,
    consecutiveToWin: number = 3
  ): Promise<number> => {
    return new Promise((resolve) => {
      if (!workerRef.current) {
        resolve(-1);
        return;
      }
      setIsCalculating(true);

      workerRef.current.onmessage = (e) => {
        setIsCalculating(false);
        resolve(e.data.move);
      };

      workerRef.current.postMessage({ board, size, currentPlayer, iterations, consecutiveToWin });
    });
  }, []);

  return { calculateMove, isCalculating };
}
