/**
 * Serviço de Gerenciamento de Arquivos
 * 
 * Responsável por operações com arquivos:
 * - Upload
 * - Download
 * - Exclusão
 * - Renomeação
 * - Movimentação
 * 
 * REFATORADO para usar Storage Layer
 */

import type {
  File as AppFile,
} from '@/shared/types';
import type {
  UploadResponse,
  MultipleUploadResponse,
  FileListItem,
  FileListOptions,
  FileServiceResponse,
} from '../types';
import { storageService } from '@/lib/storage';

/**
 * Serviço de Gerenciamento de Arquivos
 * 
 * Agora utiliza a Storage Layer para todas as operações
 */
class FileService {
  /**
   * Upload de um arquivo individual
   */
  async uploadFile(file: globalThis.File): Promise<FileServiceResponse<UploadResponse>> {
    try {
      const response = await storageService.uploadFile(file);
      
      if (!response.success) {
        return {
          success: false,
          error: response.error || 'Erro ao fazer upload',
        };
      }

      const metadata = response.data!;
      return {
        success: true,
        data: {
          success: true,
          id: metadata.id,
          fileId: metadata.id,
          name: metadata.name,
          size: metadata.size,
          type: metadata.type,
          createdAt: metadata.createdAt,
          updatedAt: metadata.updatedAt,
        },
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro ao fazer upload',
      };
    }
  }

  /**
   * Upload de múltiplos arquivos
   */
  async uploadMultipleFiles(
    files: globalThis.File[]
  ): Promise<FileServiceResponse<MultipleUploadResponse>> {
    try {
      const response = await storageService.uploadFiles(files);
      
      if (!response.success) {
        return {
          success: false,
          error: response.error || 'Erro ao fazer upload',
        };
      }

            const uploadedFiles = response.data!.map((metadata) => ({
        success: true,
        id: metadata.id,
        fileId: metadata.id,
        name: metadata.name,
        size: metadata.size,
        type: metadata.type,
        createdAt: metadata.createdAt,
        updatedAt: metadata.updatedAt,
      }));
      return {
        success: true,
        data: {
          successful: uploadedFiles.map((f) => f.id),
          failed: [],
          files: uploadedFiles,
          totalSize: uploadedFiles.reduce((sum, f) => sum + f.size, 0),
          count: uploadedFiles.length,
        },
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro ao fazer upload',
      };
    }
  }

  /**
   * Download de arquivo
   */
  async downloadFile(fileId: string): Promise<FileServiceResponse<Blob>> {
    try {
      const response = await storageService.downloadFile(fileId);
      
      if (!response.success) {
        return {
          success: false,
          error: response.error || 'Erro ao fazer download',
        };
      }

      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro ao fazer download',
      };
    }
  }

  /**
   * Deletar arquivo
   */
  async deleteFile(fileId: string): Promise<FileServiceResponse<void>> {
    try {
      const response = await storageService.deleteFile(fileId, false);
      
      if (!response.success) {
        return {
          success: false,
          error: response.error || 'Erro ao deletar arquivo',
        };
      }

      return {
        success: true,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro ao deletar arquivo',
      };
    }
  }

  /**
   * Deletar múltiplos arquivos
   */
  async deleteMultipleFiles(fileIds: string[]): Promise<FileServiceResponse<void>> {
    try {
      const response = await storageService.deleteFiles(fileIds, false);
      
      if (!response.success) {
        return {
          success: false,
          error: response.error || 'Erro ao deletar arquivos',
        };
      }

      return {
        success: true,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro ao deletar arquivos',
      };
    }
  }

  /**
   * Renomear arquivo
   */
  async renameFile(
    fileId: string,
    newName: string
  ): Promise<FileServiceResponse<FileListItem>> {
    try {
      const response = await storageService.renameFile(fileId, newName);
      
      if (!response.success) {
        return {
          success: false,
          error: response.error || 'Erro ao renomear arquivo',
        };
      }

      const metadata = response.data!;
      return {
        success: true,
        data: {
          id: metadata.id,
          name: metadata.name,
          type: metadata.type,
          size: metadata.size,
          createdAt: metadata.createdAt,
          updatedAt: metadata.updatedAt,
          parentId: metadata.parentId,
        },
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro ao renomear arquivo',
      };
    }
  }

  /**
   * Mover arquivo
   */
  async moveFile(
    fileId: string,
    newParentId: string
  ): Promise<FileServiceResponse<FileListItem>> {
    try {
      const response = await storageService.moveFile(fileId, newParentId);
      
      if (!response.success) {
        return {
          success: false,
          error: response.error || 'Erro ao mover arquivo',
        };
      }

      const metadata = response.data!;
      return {
        success: true,
        data: {
          id: metadata.id,
          name: metadata.name,
          type: metadata.type,
          size: metadata.size,
          createdAt: metadata.createdAt,
          updatedAt: metadata.updatedAt,
          parentId: metadata.parentId,
        },
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro ao mover arquivo',
      };
    }
  }

  /**
   * Listar arquivos de uma pasta
   */
  async listFiles(
    folderId?: string,
    options?: FileListOptions
  ): Promise<FileServiceResponse<FileListItem[]>> {
    try {
      const response = await storageService.listFolder(folderId || 'root', {
        parentId: folderId || 'root',
        pageSize: options?.limit,
        pageToken: options?.offset?.toString(),
      });
      
      if (!response.success) {
        return {
          success: false,
          error: response.error || 'Erro ao listar arquivos',
        };
      }

      const items = response.data!.items.map((metadata) => ({
        id: metadata.id,
        name: metadata.name,
        type: metadata.type,
        size: metadata.size,
        createdAt: metadata.createdAt,
        updatedAt: metadata.updatedAt,
        parentId: metadata.parentId,
      }));

      return {
        success: true,
        data: items,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro ao listar arquivos',
      };
    }
  }

  /**
   * Obter metadados de arquivo
   */
  async getFileMetadata(fileId: string): Promise<FileServiceResponse<FileListItem>> {
    try {
      const response = await storageService.getMetadata(fileId);
      
      if (!response.success) {
        return {
          success: false,
          error: response.error || 'Erro ao obter metadados',
        };
      }

      const metadata = response.data!;
      return {
        success: true,
        data: {
          id: metadata.id,
          name: metadata.name,
          type: metadata.type,
          size: metadata.size,
          createdAt: metadata.createdAt,
          updatedAt: metadata.updatedAt,
          parentId: metadata.parentId,
        },
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro ao obter metadados',
      };
    }
  }
}

/**
 * Instância singleton do serviço de arquivos
 */
export const fileService = new FileService();
