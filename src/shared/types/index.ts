/**
 * Tipos Compartilhados — Prospecção Ativa
 *
 * Tipos base utilizados por todos os módulos da aplicação.
 */

// ============================================
// Entidades Base
// ============================================

export interface User {
  id: string;
  name: string | null;
  email: string;
  image?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Session {
  user: User;
  expires: string;
  accessToken?: string;
}

export interface AuthResponse {
  success: boolean;
  user?: User;
  error?: string;
}

// ============================================
// Sistema de Arquivos
// ============================================

export interface File {
  id: string;
  name: string;
  size: number;
  type: string;
  mimeType?: string;
  createdAt: Date;
  updatedAt: Date;
  parentId?: string | null;
  ownerId?: string;
  googleDriveId?: string;
}

export interface Folder {
  id: string;
  name: string;
  parentId?: string | null;
  ownerId?: string;
  createdAt: Date;
  updatedAt: Date;
  googleDriveId?: string;
}

export type FileSystemItem = File | Folder;

// ============================================
// Respostas de API
// ============================================

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T = unknown> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasNextPage: boolean;
  nextPageToken?: string;
}
