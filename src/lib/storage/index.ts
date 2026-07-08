/**
 * Storage Layer — Prospecção Ativa
 *
 * Ponto de entrada da camada de armazenamento.
 * O provedor concreto é determinado pela variável de ambiente
 * NEXT_PUBLIC_STORAGE_PROVIDER ('local' | 'google_drive').
 *
 * Em produção, substitua esta implementação stub pela integração
 * real com o Google Drive API conforme documentado em docs/ARCHITECTURE.md.
 */

import type {
  IStorageService,
  FileMetadata,
  ListFolderOptions,
  ListFolderResult,
  StorageResponse,
} from './types';

/**
 * Implementação stub da Storage Layer.
 *
 * Esta classe serve como contrato de interface durante o desenvolvimento.
 * Todos os métodos lançam erros informativos indicando que a integração
 * real com o provedor de armazenamento ainda precisa ser configurada.
 */
class StorageService implements IStorageService {
  private get provider(): string {
    return process.env.NEXT_PUBLIC_STORAGE_PROVIDER ?? 'local';
  }

  private notConfigured(method: string): never {
    throw new Error(
      `[StorageService] O método "${method}" ainda não está implementado para o provedor "${this.provider}". ` +
        'Configure as credenciais do Google Drive e implemente a integração conforme docs/ARCHITECTURE.md.'
    );
  }

  async uploadFile(_file: File): Promise<StorageResponse<FileMetadata>> {
    this.notConfigured('uploadFile');
  }

  async uploadFiles(_files: File[]): Promise<StorageResponse<FileMetadata[]>> {
    this.notConfigured('uploadFiles');
  }

  async downloadFile(_fileId: string): Promise<StorageResponse<Blob>> {
    this.notConfigured('downloadFile');
  }

  async deleteFile(_fileId: string, _permanent?: boolean): Promise<StorageResponse<void>> {
    this.notConfigured('deleteFile');
  }

  async deleteFiles(_fileIds: string[], _permanent?: boolean): Promise<StorageResponse<void>> {
    this.notConfigured('deleteFiles');
  }

  async renameFile(_fileId: string, _newName: string): Promise<StorageResponse<FileMetadata>> {
    this.notConfigured('renameFile');
  }

  async moveFile(_fileId: string, _newParentId: string): Promise<StorageResponse<FileMetadata>> {
    this.notConfigured('moveFile');
  }

  async listFolder(
    _folderId: string,
    _options?: ListFolderOptions
  ): Promise<StorageResponse<ListFolderResult>> {
    this.notConfigured('listFolder');
  }

  async getMetadata(_fileId: string): Promise<StorageResponse<FileMetadata>> {
    this.notConfigured('getMetadata');
  }

  async createFolder(_name: string, _parentId?: string): Promise<StorageResponse<FileMetadata>> {
    this.notConfigured('createFolder');
  }

  async renameFolder(_folderId: string, _newName: string): Promise<StorageResponse<FileMetadata>> {
    this.notConfigured('renameFolder');
  }

  async moveFolder(
    _folderId: string,
    _newParentId?: string
  ): Promise<StorageResponse<FileMetadata>> {
    this.notConfigured('moveFolder');
  }

  async deleteFolder(_folderId: string, _recursive?: boolean): Promise<StorageResponse<void>> {
    this.notConfigured('deleteFolder');
  }
}

/**
 * Instância singleton do serviço de armazenamento.
 * Importar apenas este export nos serviços de negócio.
 */
export const storageService = new StorageService();
export type { IStorageService, FileMetadata, ListFolderOptions, ListFolderResult, StorageResponse };
