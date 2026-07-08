'use client';

/**
 * Hooks do Módulo Auth — Prospecção Ativa
 *
 * Exporta os hooks públicos de autenticação.
 * A implementação completa depende da configuração do NextAuth.js.
 */

import { useSession, signIn, signOut } from 'next-auth/react';
import type { User } from '@/shared/types';

export interface UseAuthReturn {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signIn: typeof signIn;
  signOut: typeof signOut;
}

/**
 * Hook principal de autenticação.
 * Encapsula o useSession do NextAuth.js expondo uma interface simplificada.
 */
export function useAuth(): UseAuthReturn {
  const { data: session, status } = useSession();

  const user: User | null = session?.user
    ? {
        id: (session.user as { id?: string }).id ?? '',
        name: session.user.name ?? null,
        email: session.user.email ?? '',
        image: session.user.image ?? null,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    : null;

  return {
    user,
    isAuthenticated: status === 'authenticated',
    isLoading: status === 'loading',
    signIn,
    signOut,
  };
}
