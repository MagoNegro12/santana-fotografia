Set-Location "C:\Users\Day\Documents\Projetos\Orçamentos"
$env:PATH += ";C:\Program Files\Git\cmd;C:\Program Files\GitHub CLI"
& gh repo create santana-fotografia --public --source=. --push --description "Site Santana Fotografia"
pause