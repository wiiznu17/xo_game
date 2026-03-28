import { useEffect } from 'react';
import { supabase } from '../lib/supabase';

type MovePayload = {
  id: string;
  gameId: string;
  position: number;
  symbol: string;
  moveOrder: number;
  timestamp: string;
};

export function useGameSubscription(
  gameId: string,
  onMoveReceived: (move: MovePayload) => void
) {
  useEffect(() => {
    if (!gameId) return;

    const channel = supabase
      .channel(`game-${gameId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'Move',
          filter: `gameId=eq.${gameId}`,
        },
        (payload) => {
          onMoveReceived(payload.new as MovePayload);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [gameId, onMoveReceived]);
}
