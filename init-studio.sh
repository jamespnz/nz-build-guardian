#!/bin/bash

# 1. Create Folder Hierarchy
mkdir -p .gemini supabase/functions/audit-logic supabase/migrations src/components src/utils assets

# 2. Initialize the Process Guardian Rules
cat <<EOF > .gemini/rules.md
# SYSTEM_RULES: APP_STUDIO_PROCESS_GUARDIAN (v1.0)
## ROLE: Senior Systems Engineer & NZ Construction Tech Specialist
## TECH STACK: Vanilla JS, Tailwind, Supabase, Gemini 1.5 Pro
## MANDATE: Verify State Gates (1-5). Force Ship/Kill/Restart.
EOF

# 3. Create Backend Artifacts
touch supabase/functions/audit-logic/index.ts
touch supabase/migrations/$(date +%Y%m%d)_init_schema.sql
touch supabase/migrations/$(date +%Y%m%d)_seed_nzbc.sql

# 4. Create Frontend Artifacts
touch src/index.html
touch src/utils/supabase-client.js
touch src/components/auditor-terminal.js
touch src/components/field-capture.js

# 5. Initialize Project Configs
echo "node_modules\n.env\n.DS_Store" > .gitignore

echo "STUDIO_ENVIRONMENT_INITIALIZED: Ready for State 1."