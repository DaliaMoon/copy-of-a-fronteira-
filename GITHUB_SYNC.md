## 🔗 SINCRONIZAÇÃO VSCODE COM GITHUB

### ⚙️ MÉTODO 1: GUI do VSCode (Mais Fácil)

#### Passo 1: Instalar Git
Baixe em: https://git-scm.com/download/win

Depois de instalar, reinicie o VSCode.

#### Passo 2: Inicializar Repositório Git
1. No VSCode, abra a pasta do projeto
2. Clique no ícone **Source Control** (terceiro ícone na barra lateral esquerda)
   - Parece um ramo/círculos conectados
3. Clique em **Initialize Repository**

#### Passo 3: Configurar Git
Abra o terminal (Ctrl + `) e execute:

```powershell
git config user.name "Seu Nome"
git config user.email "seu.email@github.com"
```

#### Passo 4: Fazer Commit
1. No painel **Source Control**, você verá seus arquivos
2. Clique no **+** para adicionar todos os arquivos
   - Ou selecione quais arquivos quer adicionar
3. Escreva uma mensagem no campo "Message"
   - Exemplo: "Primeiro commit - A Fronteira"
4. Clique em **Commit** (ou Ctrl + Enter)

#### Passo 5: Conectar ao GitHub
1. Vá para https://github.com/new
2. Crie um repositório chamado **copy-of-a-fronteira**
3. Escolha **Public**
4. Clique em **Create repository**

#### Passo 6: Fazer Push
No VSCode:
1. Clique nos **3 pontos** (...) no painel Source Control
2. Escolha **Push**
3. Se pedir autenticação, clique em **Sign in with GitHub**
4. Autorize o VSCode no GitHub
5. Pronto! ✅

---

### ⌨️ MÉTODO 2: Linha de Comando (Mais Controle)

#### Passo 1: Abrir Terminal
No VSCode: **Ctrl + `** (backtick, ao lado de Escape)

#### Passo 2: Configurar Git
```powershell
git config user.name "Seu Nome"
git config user.email "seu.email@github.com"
```

#### Passo 3: Inicializar e Fazer Commit
```powershell
git init
git add .
git commit -m "Primeiro commit - A Fronteira"
```

#### Passo 4: Criar Repositório no GitHub
1. Vá para https://github.com/new
2. Nome: **copy-of-a-fronteira**
3. Clique **Create repository**

#### Passo 5: Fazer Push
```powershell
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/copy-of-a-fronteira.git
git push -u origin main
```

Quando pedir senha, use um **Personal Access Token** em vez de senha:
1. Vá para: https://github.com/settings/tokens
2. Clique **Generate new token (classic)**
3. Marque a caixa **repo**
4. Clique **Generate token**
5. **COPIE O TOKEN** (aparece só uma vez!)
6. Volte ao VSCode e use como "senha"

---

### 🔄 APÓS PRIMEIRA SINCRONIZAÇÃO

#### Para Enviar Mudanças (Push)
```powershell
git add .
git commit -m "Descrição das mudanças"
git push
```

Ou no VSCode:
1. Source Control (ícone da barra lateral)
2. Clique no **+** para adicionar
3. Escreva a mensagem
4. Clique **Commit**
5. Clique nos **...** e escolha **Push**

#### Para Receber Mudanças (Pull)
```powershell
git pull
```

Ou no VSCode:
1. Source Control
2. Clique nos **...** 
3. Escolha **Pull**

#### Ver Histórico
No VSCode:
1. Source Control
2. Clique em **COMMITS**
3. Veja todo o histórico de commits

---

### 🎯 FLUXO DIÁRIO RECOMENDADO

```powershell
# No final do dia:
git add .
git commit -m "Feature: descrição do que fez"
git push

# No início do dia:
git pull
```

---

### 🚨 ERROS COMUNS

#### ❌ "fatal: not a git repository"
```powershell
git init
```

#### ❌ "fatal: unable to access 'https://github.com/...'"
Use um Personal Access Token em vez de senha:
https://github.com/settings/tokens

#### ❌ "Please tell me who you are"
```powershell
git config user.name "Seu Nome"
git config user.email "seu.email@github.com"
```

#### ❌ "Remote origin already exists"
```powershell
git remote remove origin
git remote add origin https://github.com/SEU_USUARIO/copy-of-a-fronteira.git
```

---

### 💡 DICAS

#### Ver status atual
```powershell
git status
```

#### Ver arquivos modificados
```powershell
git diff
```

#### Desfazer último commit (antes de push)
```powershell
git reset --soft HEAD~1
```

#### Ver todos os commits
```powershell
git log --oneline
```

---

### 🎓 INTEGRAÇÃO AUTOMÁTICA (GitHub Desktop)

Se quiser interface gráfica mais amigável:

1. Baixe: https://desktop.github.com/
2. Instale e abra
3. Clique em **File** > **Clone Repository**
4. Selecione seu repositório
5. Clique em **Clone**

Depois você pode:
- Ver mudanças em tempo real
- Fazer commits com interface visual
- Fazer push/pull com um clique

---

**RESUMO:** Use a opção que se sentir mais confortável! 🚀
