## 🚀 GUIA DE DEPLOY - A FRONTEIRA

### ✅ Status Atual do Projeto
- ✓ Projeto React + TypeScript 100% funcional
- ✓ Sistema de fórum com moderação implementado
- ✓ 10 erros de acessibilidade CORRIGIDOS
- ✓ Build otimizado (612 KB)
- ✓ Pronto para deploy!

---

## 🌐 DEPLOY EM 5 MINUTOS

### PASSO 1: Instalar Git (se não tiver)
Se aparecer erro de "git não reconhecido", baixe em: https://git-scm.com/download/win

Instale usando as opções padrão.

---

### PASSO 2: Criar Repositório no GitHub

1. Vá para https://github.com/new
2. **Nome do repositório:** `copy-of-a-fronteira`
3. **Descrição:** (opcional) "A Fronteira - RPG Web"
4. Escolha **Public**
5. Clique em **Create repository**

Você verá uma tela com comandos. **COPIE EXATAMENTE ISSO:**

```
git init
git add .
git commit -m "Primeiro commit - A Fronteira"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/copy-of-a-fronteira.git
git push -u origin main
```

---

### PASSO 3: Executar os Comandos Git

Abra o **PowerShell** nesta pasta (`copy-of-a-fronteira (1)`) e execute:

```powershell
cd "c:\Users\letic\Downloads\copy-of-a-fronteira (1)"
git init
git add .
git commit -m "Primeiro commit - A Fronteira"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/copy-of-a-fronteira.git
git push -u origin main
```

Aguarde até aparecer "✓" em verde.

---

### PASSO 4: Deploy na Vercel

1. Vá para https://vercel.com/signup
2. Clique em **Continue with GitHub**
3. Autorize a Vercel a acessar seus repositórios GitHub
4. Clique em **New Project**
5. Procure e selecione **copy-of-a-fronteira**
6. Deixe as configurações padrão
7. Clique em **Deploy**
8. Aguarde ~2-3 minutos

**PRONTO! 🎉**

Você terá uma URL como: `https://copy-of-a-fronteira.vercel.app`

---

## 📱 Como Compartilhar

Compartilhe essa URL com qualquer pessoa! Ela pode acessar de qualquer lugar:

```
https://copy-of-a-fronteira.vercel.app
```

---

## 🔄 Próximas Atualizações

Sempre que você fizer mudanças no código:

```powershell
git add .
git commit -m "Descrição das mudanças"
git push
```

Vercel automaticamente vai fazer deploy! ✨

---

## 🎮 Credenciais de Teste

**Email de Administrador:**
```
admin@test.com
Senha: qualquer uma
```

**Email de Usuário Regular:**
```
user@test.com
Senha: qualquer uma
```

---

## 📞 Precisa de Ajuda?

Erros comuns:

❌ **"git não é reconhecido"**
→ Instale Git em: https://git-scm.com/download/win

❌ **"Authentication failed"**
→ Use o token do GitHub ao fazer push (gerador em: https://github.com/settings/tokens)

❌ **"Vercel build error"**
→ Verifique se `npm run build` funciona localmente

---

**Boa sorte! 🚀**
