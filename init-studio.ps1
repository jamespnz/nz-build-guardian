# 1. Create Folder Hierarchy
$folders = @(
    ".gemini", 
    "supabase/functions/audit-logic", 
    "supabase/migrations", 
    "src/components", 
    "src/utils", 
    "assets"
)
foreach ($folder in $folders) {
    New-Item -Path $folder -ItemType Directory -Force
}

# 2. Initialize the Process Guardian Rules
$rules = @"
# SYSTEM_RULES: APP_STUDIO_PROCESS_GUARDIAN (v1.0)
## ROLE: Senior Systems Engineer & NZ Construction Tech Specialist
## TECH STACK: Vanilla JS, Tailwind, Supabase, Gemini 1.5 Pro
## MANDATE: Verify State Gates (1-5). Force Ship/Kill/Restart.
"@
$rules | Out-File -FilePath ".gemini/rules.md" -Encoding utf8

# 3. Create Backend Artifacts
$date = Get-Date -Format "yyyyMMdd"
New-Item -Path "supabase/functions/audit-logic/index.ts" -ItemType File -Force
New-Item -Path "supabase/migrations/$($date)_init_schema.sql" -ItemType File -Force
New-Item -Path "supabase/migrations/$($date)_seed_nzbc.sql" -ItemType File -Force

# 4. Create Frontend Artifacts
New-Item -Path "src/index.html" -ItemType File -Force
New-Item -Path "src/utils/supabase-client.js" -ItemType File -Force
New-Item -Path "src/components/auditor-terminal.js" -ItemType File -Force
New-Item -Path "src/components/field-capture.js" -ItemType File -Force

# 5. Initialize Gitignore
"node_modules`n.env`n.DS_Store" | Out-File -FilePath ".gitignore" -Encoding utf8

Write-Host "STUDIO_ENVIRONMENT_INITIALIZED: Ready for State 1." -ForegroundColor Cyan