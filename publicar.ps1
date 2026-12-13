# Sube los cambios a GitHub (cuenta Mordevl): solo commit + push
Set-Location -Path $PSScriptRoot
git add -A
git commit -m "Actualizar pagina" | Out-Null
git remote set-url origin "https://mordevl@github.com/Mordevl/cumple-joselyn.git"
git push
if ($LASTEXITCODE -eq 0) { Write-Host ''; Write-Host 'Listo. En uno o dos minutos se ve en https://mordevl.github.io/cumple-joselyn/' -ForegroundColor Green }
