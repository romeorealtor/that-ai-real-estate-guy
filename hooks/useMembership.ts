'use client';

import { useState, useEffect, useCallback } from 'react';
import { MembershipState, Tier } from '@/types';

const STORAGE_KEY = 'taireg_membership';

const defaultState: MembershipState = {
  isLoggedIn: false,
  tier: 'free',
  email: '',
};

export function useMembership() {
  const [state, setState] = useState<MembershipState>(defaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setState(JSON.parse(stored));
      }
    } catch {}
    setHydrated(true);
  }, []);

  const login = useCallback((email: string, tier: Tier = 'free') => {
    const next: MembershipState = { isLoggedIn: true, tier, email };
    setState(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }, []);

  const logout = useCallback(() => {
    setState(defaultState);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  }, []);

  const canAccess = useCallback(
    (requiredTier: Tier): boolean => {
      if (!state.isLoggedIn) return requiredTier === 'free';
      const order: Tier[] = ['free', 'subscriber', 'inner-circle'];
      return order.indexOf(state.tier) >= order.indexOf(requiredTier);
    },
    [state]
  );

  return { ...state, hydrated, login, logout, canAccess };
}
