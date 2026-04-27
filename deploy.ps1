$ErrorActionPreference = "Continue"
Set-Location "C:\Users\Day\Documents\Projetos\Orçamentos"

$env:PATH = "C:\Program Files\Git\cmd;C:\Program Files\GitHub CLI;" + $env:PATH
$env:GIT_PREFIX = "C:\Program Files\Git\cmd"

git remote add origin https://github.com/MagoNegro12/santana-fotografia.git 2>$null

& "C:\Program Files\GitHub CLI\gh.exe" repo create santana-fotografia --public --description "Site Santana Fotografia" --clone=false

git branch -M main
git push -u origin main

Write-Host "Feito!" -ForegroundColor Green