@echo off
REM Script para fazer deploy automático em Vercel
REM Execute este arquivo para começar o processo

echo.
echo ================================
echo  DEPLOY - A FRONTEIRA
echo ================================
echo.
echo ⚠️  Este script requer Git instalado
echo 📥 Baixe em: https://git-scm.com/download/win
echo.

REM Verificar se Git está instalado
git --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Git não está instalado!
    echo.
    echo 1. Baixe Git em: https://git-scm.com/download/win
    echo 2. Instale (próximo em todas as telas)
    echo 3. Reinicie VSCode
    echo 4. Execute este script novamente
    echo.
    echo Alternativamente, leia: GITHUB_SETUP.md
    echo.
    pause
    exit /b 1
)

echo ✅ Git detectado!
echo.

REM Verificar repositório Git
if not exist .git (
    echo ❓ Repositório Git não inicializado
    echo.
    echo Inicializando Git...
    git init
    echo.
)

REM Verificar status
echo 📊 Status do projeto:
git status
echo.

REM Perguntar se quer fazer push
setlocal enabledelayedexpansion
set /p continue="Deseja continuar com o deploy? (S/N): "

if /i "%continue%"=="N" (
    echo ❌ Deploy cancelado
    exit /b 0
)

if /i "%continue%"=="S" (
    echo.
    echo 📦 Adicionando arquivos...
    git add .
    
    echo.
    echo 💾 Criando commit...
    set /p message="Digite uma mensagem para o commit (padrão: Deploy automático): "
    if "!message!"=="" set message=Deploy automático
    
    git commit -m "!message!"
    
    echo.
    echo 🚀 Fazendo push para GitHub...
    git push -u origin main
    
    if errorlevel 1 (
        echo.
        echo ❌ Erro ao fazer push!
        echo Verifique se:
        echo 1. Você está no branch main
        echo 2. O repositório remoto está configurado
        echo 3. Você tem permissão no GitHub
        echo.
        pause
        exit /b 1
    )
    
    echo.
    echo ✅ Push realizado com sucesso!
    echo.
    echo 🌐 Próximo passo:
    echo 1. Acesse https://vercel.com/
    echo 2. Clique em "New Project"
    echo 3. Selecione "copy-of-a-fronteira"
    echo 4. Clique em "Deploy"
    echo.
    echo Isso é tudo! Deploy automático em 2-3 minutos! 🎉
    echo.
    pause
) else (
    echo ❌ Entrada inválida
    pause
    exit /b 1
)
