# Guia de Deploy — Prospecção Ativa

Este documento descreve o processo de implantação, configuração e manutenção do sistema **Prospecção Ativa** em ambiente de produção.

## 1. Instalação e Requisitos

A aplicação requer **Node.js 18+** e um banco de dados **PostgreSQL 14+**. Para iniciar a instalação, clone o repositório e instale as dependências:

```bash
npm install
```

## 2. Configuração de Ambiente

Crie um arquivo `.env.local` na raiz do projeto com base no `.env.example`. As variáveis obrigatórias incluem:

| Variável | Descrição |
|----------|-----------|
| `DATABASE_URL` | String de conexão com o banco PostgreSQL |
| `NEXTAUTH_SECRET` | Chave secreta para criptografia de sessões |
| `GOOGLE_CLIENT_ID` | ID do cliente OAuth 2.0 do Google |
| `GOOGLE_CLIENT_SECRET` | Segredo do cliente OAuth 2.0 do Google |

### Configuração do Google Cloud

1. Acesse o [Google Cloud Console](https://console.cloud.google.com/).
2. Habilite as APIs: **Google Drive API**, **Google Docs API** e **Google Sheets API**.
3. Configure a tela de consentimento OAuth e crie credenciais do tipo **ID do cliente OAuth 2.0 (Aplicativo Web)**.
4. Adicione a URI de redirecionamento: `https://seu-dominio.com/api/auth/callback/google`.

## 3. Build e Execução

Para preparar a aplicação para produção, execute o processo de build:

```bash
npm run build
```

Após o build, inicie o servidor:

```bash
npm start
```

## 4. Manutenção e Atualização

### Processo de Atualização

Para atualizar a aplicação, siga os passos abaixo:
1. Puxe as alterações do repositório: `git pull origin main`.
2. Instale novas dependências: `npm install`.
3. Aplique migrações de banco: `npx prisma migrate deploy`.
4. Re-execute o build: `npm run build`.
5. Reinicie o processo: `pm2 restart all` (ou similar).

### Rollback

Em caso de falha crítica, reverta para o commit estável anterior:
```bash
git checkout <tag-ou-hash-estavel>
npm install
npm run build
npm start
```

## 5. Boas Práticas

- **Segurança**: Nunca exponha o arquivo `.env` publicamente. Use gerenciadores de segredos se possível.
- **Logs**: Monitore os logs do servidor para identificar erros de integração com o Google Drive.
- **Backup**: Realize backups periódicos do banco de dados PostgreSQL, embora os arquivos estejam seguros no Google Drive.
