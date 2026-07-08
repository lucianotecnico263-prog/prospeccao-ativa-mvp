/**
 * Tipos da Storage Layer — Prospecção Ativa
 *
 * Define contratos de dados para a camada de armazenamento,
 * abstraindo a implementação concreta (Google Drive, local, etc.).
 */

// ============================================
// Metadados de Arquivo
// ============================================

export interface FileMetadata {
  id: string;
  name: string;
  size: number;
  type: string;
  mimeType?: string;
  parentId?: string | null;
  googleDriveId?: string;
  downloadUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================
// Opções de Listagem
// ============================================

export interface ListFolderOptions {
  parentId?: string;
  pageSize?: number;
  pageToken?: string;
  orderBy?: 'name' | 'createdTime' | 'modifiedTime';
  orderDirection?: 'asc' | 'desc';
}

export interface ListFolderResult {
  items: FileMetadata[];
  nextPageToken?: string;
  totalCount?: number;
}

// ============================================
// Respostas da Storage Layer
// ============================================

export interface StorageResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

// ============================================
// Contrato do Serviço de Armazenamento
// ============================================

export interface IStorageService {
  uploadFile(file: File): Promise<StorageResponse<FileMetadata>>;
  uploadFiles(files: File[]): Promise<StorageResponse<FileMetadata[]>>;
  downloadFile(fileId: string): Promise<StorageResponse<Blob>>;
  deleteFile(fileId: string, permanent?: boolean): Promise<StorageResponse<void>>;
  deleteFiles(fileIds: string[], permanent?: boolean): Promise<StorageResponse<void>>;
  renameFile(fileId: string, newName: string): Promise<StorageResponse<FileMetadata>>;
  moveFile(fileId: string, newParentId: string): Promise<StorageResponse<FileMetadata>>;
  listFolder(folderId: string, options?: ListFolderOptions): Promise<StorageResponse<ListFolderResult>>;
  getMetadata(fileId: string): Promise<StorageResponse<FileMetadata>>;
  createFolder(name: string, parentId?: string): Promise<StorageResponse<FileMetadata>>;
  renameFolder(folderId: string, newName: string): Promise<StorageResponse<FileMetadata>>;
  moveFolder(folderId: string, newParentId?: string): Promise<StorageResponse<FileMetadata>>;
  deleteFolder(folderId: string, recursive?: boolean): Promise<StorageResponse<void>>;
}
