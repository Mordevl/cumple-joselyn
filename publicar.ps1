# Publica la pagina en GitHub Pages con la cuenta mordevl, todo por comandos:
# 1) inicio de sesion  2) crea el repositorio  3) commit + push  4) activa Pages
$ErrorActionPreference = 'Continue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$usuario = 'mordevl'
$repo    = 'cumple-joselyn'
Set-Location -Path $PSScriptRoot

function Fin($msg, $color) { Write-Host ''; Write-Host $msg -ForegroundColor $color; exit }

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Fin 'No tienes Git instalado. Descargalo de https://git-scm.com/download/win y vuelve a intentarlo.' Red
}

# 1) Credencial de la cuenta mordevl (si hace falta, se abre la ventana de inicio de sesion de GitHub)
Write-Host "Paso 1/4: iniciando sesion en GitHub como $usuario ..." -ForegroundColor Cyan
Write-Host 'Si se abre una ventana de GitHub, inicia sesion con la cuenta mordevl.' -ForegroundColor Yellow
$pedido = "protocol=https`nhost=github.com`nusername=$usuario`n`n"
$cred   = $pedido | git credential fill
$token  = ($cred | Where-Object { $_ -like 'password=*' }) -replace '^password=', ''
if (-not $token) { Fin 'No se obtuvo la sesion de GitHub. Vuelve a intentarlo.' Red }

$h = @{ Authorization = "Bearer $token"; Accept = 'application/vnd.github+json'; 'User-Agent' = 'publicar-cumple' }
try { $yo = Invoke-RestMethod -Uri 'https://api.github.com/user' -Headers $h } catch { $yo = $null }
if (-not $yo -or $yo.login -ne $usuario) {
  $cual = if ($yo) { $yo.login } else { 'una cuenta desconocida' }
  ($cred -join "`n") + "`n`n" | git credential reject
  Fin "Iniciaste sesion como $cual, no como $usuario. Vuelve a abrir publicar.bat y entra con mordevl." Red
}
($cred -join "`n") + "`n`n" | git credential approve
Write-Host "  Sesion correcta: $($yo.login)" -ForegroundColor Green

# 2) Crear el repositorio si no existe
Write-Host "Paso 2/4: repositorio $usuario/$repo ..." -ForegroundColor Cyan
$existe = $true
try { Invoke-RestMethod -Uri "https://api.github.com/repos/$usuario/$repo" -Headers $h | Out-Null } catch { $existe = $false }
if (-not $existe) {
  $cuerpo = @{ name = $repo; private = $false; description = 'Feliz cumpleanos, Joselyn' } | ConvertTo-Json
  try { Invoke-RestMethod -Method Post -Uri 'https://api.github.com/user/repos' -Headers $h -Body $cuerpo -ContentType 'application/json' | Out-Null; Write-Host '  Repositorio creado.' -ForegroundColor Green }
  catch { Fin "No se pudo crear el repositorio: $($_.Exception.Message)" Red }
} else { Write-Host '  Ya existia, se actualiza.' -ForegroundColor Green }

# 3) Commit y push
Write-Host 'Paso 3/4: commit y push ...' -ForegroundColor Cyan
if (-not (Test-Path .git)) { git init | Out-Null }
git config user.name  $usuario
git config user.email "$usuario@users.noreply.github.com"
git add -A
git commit -m "Pagina de cumpleanos para Joselyn" | Out-Null
git branch -M main
$url = "https://$usuario@github.com/$usuario/$repo.git"
if ((git remote) -contains 'origin') { git remote set-url origin $url } else { git remote add origin $url }
git push -u origin main
if ($LASTEXITCODE -ne 0) { Fin 'No se pudo hacer el push.' Red }

# 4) Activar GitHub Pages (rama main, carpeta raiz)
Write-Host 'Paso 4/4: activando GitHub Pages ...' -ForegroundColor Cyan
$pages = '{"source":{"branch":"main","path":"/"}}'
try { Invoke-RestMethod -Method Post -Uri "https://api.github.com/repos/$usuario/$repo/pages" -Headers $h -Body $pages -ContentType 'application/json' | Out-Null; Write-Host '  Pages activado.' -ForegroundColor Green }
catch { Write-Host '  Pages ya estaba activado (o se activara en un momento).' -ForegroundColor Green }

Fin "LISTO. En uno o dos minutos la pagina estara en: https://$usuario.github.io/$repo/" Green
