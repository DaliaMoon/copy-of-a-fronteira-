## 🎯 SINCRONIZAÇÃO VSCODE + GITHUB (Guia Visual)

### 📋 Resumo Rápido

```
INSTALAR GIT → VSCODE RECONHECE → FAZER PUSH → GITHUB
```

---

## PASSO 1️⃣: Instalar Git

### Windows
1. Abra: https://git-scm.com/download/win
2. Clique para baixar
3. Execute o `.exe` baixado
4. Clique **Next** em tudo
5. Clique **Install**
6. Clique **Finish**

**⚠️ IMPORTANTE:** Reinicie o VSCode!

---

## PASSO 2️⃣: Criar Repositório no GitHub

### Vá para GitHub
1. Abra: https://github.com/new
2. Preencha:
   ```
   Repository name: copy-of-a-fronteira
   Description: A Fronteira - RPG Web
   Visibility: Public ✓
   ```
3. Clique **Create repository**

### Você verá:
```
Quick setup — if you've done this kind of thing before

…or create a new repository on the command line
echo "# copy-of-a-fronteira" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/SEUSUSARIO/copy-of-a-fronteira.git
git push -u origin main
```

**COPIE ESSA URL:** `https://github.com/SEUSUSARIO/copy-of-a-fronteira.git`

---

## PASSO 3️⃣: VSCode Source Control

### Abra VSCode na pasta do projeto

Clique no **ícone de Source Control** (terceiro ícone, parece um círculo com círculos):

```
║ ↓ (Explorer)
║ ⧗ (Search)
║ ⊕ (Source Control) ← ESTE
║ ▶ (Run and Debug)
║ ⬚ (Extensions)
```

---

## PASSO 4️⃣: Fazer Commit

Na aba **Source Control**, você verá:

```
SOURCE CONTROL: GIT
───────────────────────
❌ Initialize Repository
```

Se aparecer um botão **Initialize Repository**, clique nele.

Depois você verá:

```
SOURCE CONTROL: GIT
───────────────────────
CHANGES (15)
  📝 App.tsx
  📝 index.tsx
  📝 README.md
  ... (todos os arquivos)

Message (escreva aqui)
┌──────────────────────────┐
│ Primeiro commit         │
└──────────────────────────┘

[Commit] [Stage All] [More Actions]
```

### Adicionar todos os arquivos
1. Clique em **Stage All** (ou clique `+` em cada arquivo)

### Escrever mensagem
1. Clique no campo **Message**
2. Escreva: `Primeiro commit - A Fronteira`

### Fazer commit
1. Clique em **Commit** (ou Ctrl + Enter)

Você verá:
```
✅ Source Control
COMMITS
  (aqui aparecerá seu commit)
```

---

## PASSO 5️⃣: Conectar ao GitHub

### Clique no menu (...)
Na parte de cima de Source Control, clique nos **três pontos** `...`

Você verá opções:
```
Push
Pull
Sync
...
```

### Clique em Push
1. Clique **Push**
2. Uma janela pode pedir para conectar ao GitHub
3. Clique em **Sign in with GitHub**
4. Seu navegador abrirá o GitHub
5. Autorize o VSCode
6. Volta ao VSCode automaticamente

### Se pedir URL remota:
Se pedir a URL do GitHub:
1. Clique em **Add remote**
2. Cole: `https://github.com/SEUSUSARIO/copy-of-a-fronteira.git`
3. Enter
4. Agora clique em **Push** novamente

---

## PASSO 6️⃣: Verificar no GitHub

1. Vá para: `https://github.com/SEUSUSARIO/copy-of-a-fronteira`
2. Você deve ver seus arquivos!
3. Clique em **Commits** para ver seu commit

```
✅ Seu projeto está sincronizado!
```

---

## 🔄 PRÓXIMAS VEZES (Fluxo Diário)

### 1. Fazer mudanças nos arquivos
Edite seus arquivos normalmente no VSCode

### 2. Commit automático
Na aba **Source Control**:
- Clique o `+` em cima de **CHANGES**
- Escreva mensagem (ex: "Adicionar fórum")
- Clique **Commit**

### 3. Push para GitHub
Clique nos `...` > **Push**

**Pronto! Suas mudanças estão no GitHub!** 🎉

---

## 🆘 Problemas Comuns

### ❌ "Source Control não aparece"
→ Clique no terceiro ícone da barra esquerda

### ❌ "Initialize Repository não aparece"
→ Rode: `git init` no terminal (Ctrl + `)

### ❌ "Push não funciona"
→ Clique em **Sign in with GitHub** quando aparecer

### ❌ "Remote origin not found"
→ Clique em **Add remote** e use a URL do GitHub

---

## 🎓 Ícones do VSCode (Barra Esquerda)

```
┌─────────────┐
│ 📁 Explorador    ← Arquivos do projeto
│ 🔍 Busca         ← Procurar texto
│ ⊕ Controle Git  ← ← CLIQUE AQUI
│ ▶ Debug          ← Executar/Debug
│ 📦 Extensões     ← Add-ons
└─────────────┘
```

---

## ✅ CHECKLIST FINAL

- [ ] Git instalado
- [ ] VSCode reiniciado
- [ ] Repositório criado no GitHub
- [ ] Source Control aparece no VSCode
- [ ] Fazendo commit
- [ ] Push funciona
- [ ] Código no GitHub

---

**Se completou tudo, seu projeto está sincronizado! 🎉**

Próximo passo: **DEPLOY_GUIDE.md** para colocar no ar
