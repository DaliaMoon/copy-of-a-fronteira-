## 🚨 IMPORTANTE: Git Não Está Instalado

Você precisa instalar Git primeiro!

---

## 1️⃣ INSTALAR GIT (PASSO A PASSO)

### Windows

1. Acesse: **https://git-scm.com/download/win**
2. Clique no arquivo `.exe` (deve baixar automaticamente)
3. Execute o instalador
4. Clique **Next** em todas as telas (opções padrão estão ótimas)
5. Clique **Install**
6. Clique **Finish**

⚠️ **IMPORTANTE:** Reinicie o VSCode após instalar!

---

## 2️⃣ APÓS INSTALAR GIT

### Abra um Terminal no VSCode

Pressione: **Ctrl + `** (backtick)

Você verá algo como:
```
PS C:\Users\letic\Downloads\copy-of-a-fronteira (1)>
```

---

## 3️⃣ SINCRONIZAR COM GITHUB

### Opção A: Sincronização Visual (Recomendado para Iniciantes)

1. **Clique no ícone de Source Control** (terceiro ícone na barra esquerda)
   - Parece um círculo com pontos conectados
2. Clique em **Initialize Repository**
3. Todos os arquivos aparecerão na lista
4. Clique no **+** (add) para adicionar todos
5. Escreva uma mensagem: `Primeiro commit - A Fronteira`
6. Clique em **Commit** ✅
7. Clique nos **...** (menu) e escolha **Push**
8. Se pedir autenticação, clique **Sign in with GitHub**
9. Autorize o VSCode no navegador que abrir

**Pronto! Seus arquivos estão no GitHub! 🎉**

---

### Opção B: Sincronização por Comando (Mais Controle)

Cole esses comandos no Terminal do VSCode um por um:

```powershell
# Passo 1: Configurar seu nome e email
git config user.name "Seu Nome Aqui"
git config user.email "seu.email@github.com"

# Passo 2: Inicializar Git
git init

# Passo 3: Adicionar todos os arquivos
git add .

# Passo 4: Criar primeiro commit
git commit -m "Primeiro commit - A Fronteira"

# Passo 5: Renomear branch para main
git branch -M main

# Passo 6: Conectar ao repositório GitHub (substitua SEU_USUARIO)
git remote add origin https://github.com/SEU_USUARIO/copy-of-a-fronteira.git

# Passo 7: Fazer push para GitHub
git push -u origin main
```

Quando aparecer a mensagem de autenticação:
- ✅ Use **GitHub** como usuário
- ✅ Use um **Personal Access Token** como senha (veja abaixo)

---

## 4️⃣ CRIAR REPOSITÓRIO NO GITHUB

1. Vá para: **https://github.com/new**
2. Preencha:
   - **Repository name:** `copy-of-a-fronteira`
   - **Description:** A Fronteira - RPG Web
   - **Visibility:** Public ✓
3. Clique **Create repository**

Você verá uma tela com os comandos (pode ignorar, já temos aqui!)

---

## 5️⃣ PERSONAL ACCESS TOKEN (Se Precisar)

Se pedir senha ao fazer push:

1. Vá para: https://github.com/settings/tokens
2. Clique **Generate new token (classic)**
3. Em "Select scopes", marque:
   - ✓ repo (acesso completo a repositórios)
4. Clique **Generate token**
5. **COPIE o token** (aparece só uma vez!)
6. Use como "senha" no VSCode

---

## 6️⃣ ATUALIZAR O CÓDIGO NO FUTURO

Sempre que fizer mudanças:

```powershell
# No Terminal do VSCode
git add .
git commit -m "Descrição das mudanças"
git push
```

Ou pelo Source Control visual:
1. Clique no **+** 
2. Escreva mensagem
3. **Commit**
4. Clique nos **...** > **Push**

---

## ✅ CHECKLIST

- [ ] Git instalado (https://git-scm.com/download/win)
- [ ] VSCode reiniciado
- [ ] GitHub account criado (https://github.com/signup)
- [ ] Repositório criado no GitHub
- [ ] Comandos git executados no Terminal VSCode
- [ ] Código está no GitHub
- [ ] URL do repositório anotada

---

## 🎉 SUCESSO!

Depois de fazer push, você terá:

```
https://github.com/SEU_USUARIO/copy-of-a-fronteira
```

Com o código sincronizado entre seu computador e GitHub!

---

**Próximo passo:** Fazer deploy em Vercel (veja DEPLOY_GUIDE.md)
