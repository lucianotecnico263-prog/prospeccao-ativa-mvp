# Checklist de Deploy — Prospecção Ativa (Sprint 20C.2)

Este checklist deve ser seguido rigorosamente antes de cada implantação em ambiente de produção para garantir a integridade, segurança e performance da aplicação.

## 1. Validação de Ambiente e Build
- [x] **Dependências instaladas**: `npm install` executado sem erros críticos.
- [x] **Build executado**: `npm run build` concluído com sucesso.
- [x] **Linting**: `npm run lint` validado (avisos permitidos, erros bloqueiam o deploy).
- [ ] **Ambiente configurado**: Arquivo `.env` preenchido com valores de produção.

## 2. Integrações e Serviços
- [ ] **OAuth configurado**: Client ID e Secret configurados no Google Cloud Console.
- [ ] **Google Cloud configurado**: APIs (Drive, Docs, Sheets) habilitadas no projeto.
- [ ] **Google Drive conectado**: Permissões de escopo `https://www.googleapis.com/auth/drive` validadas.
- [ ] **Banco de Dados**: Migrations do Prisma aplicadas no banco de produção (`npx prisma migrate deploy`).

## 3. Validação Funcional (Smoke Tests)
- [ ] **Upload validado**: Testar upload de arquivos pequenos e grandes.
- [ ] **Download validado**: Verificar se os arquivos baixados mantêm a integridade.
- [ ] **Pesquisa validada**: Busca por nome de arquivo retornando resultados corretos.
- [ ] **Compartilhamento validado**: Permissões de acesso funcionando conforme esperado.
- [ ] **Player validado**: Visualização de arquivos (PDF, Imagens, etc.) carregando corretamente.

## 4. Segurança e Performance
- [ ] **Logs revisados**: Nível de log ajustado para `warn` ou `error` em produção.
- [ ] **Segurança revisada**: Cabeçalhos HTTP de segurança ativos e `NEXTAUTH_SECRET` configurado.
- [ ] **Performance revisada**: Compressão habilitada e imagens otimizadas.

---
*Status Atual: Preparado para validação final.*
