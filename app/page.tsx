'use client';

import React from 'react';
import { FileList } from '@/modules/files/components/FileList';
import { FolderManager } from '@/modules/files/components/FolderManager';
import { UploadArea } from '@/modules/files/components/UploadArea';
import { UploadProgress } from '@/modules/files/components/UploadProgress';
import { useFileStore } from '@/modules/files/hooks/useFileStore';

/**
 * Dashboard Principal — Prospecção Ativa
 * 
 * Página inicial que integra os módulos de gerenciamento de arquivos.
 */
export default function DashboardPage() {
  const { currentFolderId, setError } = useFileStore();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black text-gray-900 dark:text-gray-100">
      <header className="bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight">Prospecção Ativa</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">v1.0.0</span>
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-medium">
              U
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar: Gerenciamento de Pastas */}
          <aside className="lg:col-span-1 space-y-6">
            <section>
              <h2 className="text-lg font-semibold mb-4">Navegação</h2>
              <FolderManager 
                onNavigate={(id) => console.log(`Navegando para: ${id}`)}
              />
            </section>
            
            <section>
              <h2 className="text-lg font-semibold mb-4">Upload</h2>
              <UploadArea />
            </section>
          </aside>

          {/* Conteúdo Principal: Lista de Arquivos */}
          <div className="lg:col-span-3 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Arquivos</h2>
              <div className="flex gap-2">
                {/* Botões de ação global podem ser adicionados aqui */}
              </div>
            </div>

            <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-800 overflow-hidden">
              <FileList 
                onFileDeleted={(id) => console.log(`Arquivo deletado: ${id}`)}
                onFileRenamed={(id, name) => console.log(`Arquivo renomeado: ${id} -> ${name}`)}
              />
            </div>

            {/* Progresso de Upload Flutuante ou Integrado */}
            <UploadProgress />
          </div>
        </div>
      </main>

      <footer className="mt-auto py-8 border-t border-gray-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-500">
          &copy; 2026 Prospecção Ativa. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
}
