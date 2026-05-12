# Cadastro de Pacientes

Sistema web para cadastro de pacientes integrado ao Supabase.

## Arquivos

```
cadastro-pacientes/
├── index.html   → página principal (formulário + lista)
├── style.css    → estilos
├── app.js       → lógica e integração com Supabase
├── banco.sql    → SQL para criar a tabela no Supabase
└── README.md
```

## Passo a passo para subir o sistema

### 1. Supabase — criar banco e tabela

1. Acesse [supabase.com](https://supabase.com) e crie um projeto
2. Vá em **SQL Editor** e cole o conteúdo de `banco.sql` → Execute
3. Em **Settings → API**, copie:
   - **Project URL** → `https://xxx.supabase.co`
   - **anon / public key**

### 2. Configurar credenciais

Abra `app.js` e substitua:

```js
const SUPABASE_URL  = 'https://SEU_PROJECT_ID.supabase.co';
const SUPABASE_ANON_KEY = 'SUA_ANON_KEY_AQUI';
```

### 3. Git — versionar o projeto

```bash
git init
echo ".env" > .gitignore
git add .
git commit -m "feat: sistema de cadastro de pacientes"
```

### 4. GitHub — enviar o código

```bash
git remote add origin https://github.com/usuario/cadastro-pacientes.git
git branch -M main
git push -u origin main
```

### 5. Vercel — publicar

1. Acesse [vercel.com](https://vercel.com) e conecte com GitHub
2. Importe o repositório `cadastro-pacientes`
3. Framework Preset: **Other**
4. Clique em **Deploy**

Pronto — a URL de produção é gerada automaticamente.
