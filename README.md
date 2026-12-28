# PERSONAL FIT

Plataforma integrada para personal trainers e alunos.

## Stack
- React + TypeScript + Vite
- Supabase Auth, Postgres e Storage
- GitHub para versionamento

## Configuração local
1. Instale as dependências: `npm install`.
2. Copie `.env.example` para `.env.local`.
3. Preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` com os dados do projeto PERSONAL-FIT no Supabase.
4. Inicie com `npm run dev`.

Nunca coloque uma chave `sb_secret_...` ou service-role no frontend ou no repositório.

## Backend inicial
A primeira migration cria:
- `profiles`: perfil vinculado ao usuário do Supabase Auth.
- `trainer_students`: vínculo entre personal e aluno.
- Bucket privado `profile-avatars` para fotos de perfil.
- Políticas RLS para limitar leitura e escrita aos próprios dados e relacionamentos autorizados.

Novos cadastros começam como aluno. A promoção de uma conta para personal deve ser feita por um fluxo administrativo confiável; o usuário não pode elevar a própria função pelo formulário de cadastro.

## Direção do produto
Painéis conectados para personal trainers e alunos, com gestão de treinos, evolução, agenda e comunicação. O dashboard atual ainda usa dados demonstrativos; a conexão do cliente Supabase e o backend estão preparados para a próxima etapa de autenticação e dados reais.
