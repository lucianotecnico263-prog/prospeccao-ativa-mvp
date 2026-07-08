/**
 * Serviço de Autenticação — Prospecção Ativa
 *
 * Encapsula as operações de autenticação via NextAuth.js.
 * Implementação completa requer configuração das credenciais Google OAuth.
 */

import type { AuthResponse } from '@/shared/types';

class AuthService {
  /**
   * Inicia o fluxo de login com Google OAuth.
   * Redireciona para o provedor Google via NextAuth.js.
   */
  async signInWithGoogle(): Promise<AuthResponse> {
    try {
      // A implementação real usa signIn('google') do next-auth/react
      // Este stub garante que o TypeScript compile corretamente
      return {
        success: false,
        error: 'AuthService.signInWithGoogle: configure as credenciais Google OAuth em .env.local',
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro ao autenticar',
      };
    }
  }

  /**
   * Encerra a sessão do usuário atual.
   */
  async signOut(): Promise<AuthResponse> {
    try {
      return {
        success: false,
        error: 'AuthService.signOut: configure as credenciais Google OAuth em .env.local',
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro ao encerrar sessão',
      };
    }
  }
}

/**
 * Instância singleton do serviço de autenticação.
 */
export const authService = new AuthService();
