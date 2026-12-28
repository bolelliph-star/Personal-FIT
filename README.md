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
4. No Supabase, em Authentication → URL Configuration, configure `http://localhost:5173` como Site URL e adicione `http://localhost:5173/**` às Redirect URLs durante o desenvolvimento local.\n5. Inicie com `npm run dev`.

Nunca coloque uma chave `sb_secret_...` ou service-role no frontend ou no repositório.

## Autenticação e perfis
- Login com e-mail e senha via Supabase Auth.
- Cadastro cria perfil automaticamente como aluno.
- A página pública apresenta a plataforma antes do login; o acesso é opcional para conhecer o produto.
- O painel é selecionado pelo campo `profiles.role`: `admin`, `personal` ou `student`.
- O formulário público não permite escolher ou alterar a própria função.
- O painel de personal ainda contém métricas e agenda demonstrativas; os dados reais serão conectados nas próximas etapas.

### Promover uma conta confiável para personal
Depois que o usuário criar a conta e confirmar o e-mail, um administrador do projeto pode executar no SQL Editor do Supabase (substituindo o e-mail):

```sql
update public.profiles p
set role = 'personal', updated_at = now()
from auth.users u
where p.id = u.id
  and lower(u.email) = lower('EMAIL_DO_PERSONAL');
```

Não disponibilize essa operação no frontend nem permita que o usuário escolha a função no cadastro.

## Backend inicial
A primeira migration cria:
- `profiles`: perfil vinculado ao usuário do Supabase Auth.
- `trainer_students`: vínculo entre personal e aluno.
- Bucket privado `profile-avatars` para fotos de perfil.
- Políticas RLS para limitar leitura e escrita aos próprios dados e relacionamentos autorizados.

Novos cadastros começam como aluno. A promoção de uma conta para personal deve ser feita por um fluxo administrativo confiável; o usuário não pode elevar a própria função pelo formulário de cadastro.

## Direção do produto
Painéis conectados para personal trainers e alunos, com gestão de treinos, evolução, agenda e comunicação. O dashboard atual ainda usa dados demonstrativos; a conexão do cliente Supabase e o backend estão preparados para a próxima etapa de autenticação e dados reais.
