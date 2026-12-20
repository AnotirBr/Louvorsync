# LouvorSync + Firebase — passo a passo

Objetivo: login de verdade (senha no servidor do Google) e **dados compartilhados** entre todos da liderança (hoje cada aparelho guarda os próprios dados no navegador).

Plano gratuito (Spark) é suficiente para o ministério.

## 1. Criar o projeto
1. Acesse https://console.firebase.google.com e entre com a conta Google da igreja.
2. **Adicionar projeto** → nome `louvorsync` → pode desativar o Google Analytics → **Criar**.
3. Na tela do projeto, clique no ícone **`</>` (Web)** → apelido `LouvorSync` → **Registrar app**.
4. Copie o bloco `firebaseConfig` que aparece (apiKey, authDomain, projectId...). Ele **não é segredo**, pode ir no `index.html`.

## 2. Ativar o login (Authentication)
1. Menu **Criação → Authentication → Vamos começar**.
2. Aba **Método de login** → **E-mail/senha** → Ativar → Salvar.
3. Aba **Usuários** → **Adicionar usuário**: cadastre cada pessoa da liderança (e-mail + senha). Só quem estiver aqui entra.
4. Aba **Configurações → Domínios autorizados** → adicione `anotirbr.github.io`.

## 3. Criar o banco (Firestore)
1. Menu **Criação → Firestore Database → Criar banco de dados**.
2. Local: `southamerica-east1 (São Paulo)` → modo **produção** → Criar.
3. Aba **Regras**, cole e **Publique**:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    // Liderança logada lê e edita tudo
    match /{doc=**} {
      allow read, write: if request.auth != null;
    }
    // Confirmação de presença: qualquer membro com o link pode marcar
    match /presencas/{id} {
      allow read: if true;
      allow create, update: if request.resource.data.keys().hasOnly(['i','n','v','at'])
        && request.resource.data.v in ['sim','nao']
        && request.resource.data.n is string && request.resource.data.n.size() < 80;
    }
    // Escalas compartilhadas: qualquer pessoa com o link pode LER
    match /publicas/{id} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## 4. Estrutura dos dados
| Coleção | Conteúdo |
|---|---|
| `songs` | músicas (título, artista, tom, BPM, link, cifra...) |
| `singers` | cantores e tons confortáveis |
| `members` | integrantes da banda |
| `scales` | escalas |
| `publicas` | escalas compartilhadas em modo exibição (link curto `#ver=ID`) |

## 5. ✅ Já implementado no código

> Login, sincronização em tempo real, migração dos dados do aparelho e link público já estão no `index.html`. Faltam só os passos 2 e 3 acima no console.
> **Use e-mails sem acento** ao cadastrar (ex.: `lideranca@pibi.com.br`). O app remove acentos ao digitar.

### Detalhes
Envie o `firebaseConfig` e peça: *"implemente o Firebase no LouvorSync conforme docs/FIREBASE.md"*. As mudanças serão:
- Carregar o SDK do Firebase (via `https://www.gstatic.com/firebasejs/...`).
- Trocar o login local por `signInWithEmailAndPassword` (e "Esqueci a senha" com `sendPasswordResetEmail`).
- Trocar `localStorage` por Firestore com `onSnapshot` → alterações aparecem **na hora** em todos os aparelhos.
- Importar automaticamente os dados que já estão no aparelho do líder no primeiro login.
- Link de compartilhar fica curto e **sempre atualizado** (lê de `publicas`).
- Cache offline do Firestore ativado (continua funcionando sem internet).

## 6. Depois de publicar
- Para incluir/remover alguém da liderança: **Authentication → Usuários**.
- Para trocar senha: o próprio usuário usa "Esqueci a senha", ou você exclui e recria.
- Backup: **Firestore → Importar/Exportar** (ou peça um botão "Exportar JSON" no app).
