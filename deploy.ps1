# One-shot deploy: creates the GitHub repo, pushes, and enables GitHub Pages.
# Prerequisite: gh auth login (done once).
$gh = "C:\Program Files\GitHub CLI\gh.exe"
Set-Location $PSScriptRoot

# 1. Create repo and push (public so GitHub Pages is free)
& $gh repo create csp-capex-dashboard --public --source . --remote origin --push --description "CSP capex intelligence dashboard - hyperscaler AI infrastructure cycle"
if (-not $?) { Write-Host "Repo may already exist - pushing instead"; git push -u origin main }

# 2. Enable GitHub Pages from main branch root
$login = (& $gh api user --jq .login)
& $gh api "repos/$login/csp-capex-dashboard/pages" -X POST -f "source[branch]=main" -f "source[path]=/" 2>$null
if (-not $?) { & $gh api "repos/$login/csp-capex-dashboard/pages" -X PUT -f "source[branch]=main" -f "source[path]=/" }

Write-Host ""
Write-Host "Dashboard will be live in ~1 minute at: https://$login.github.io/csp-capex-dashboard/"
