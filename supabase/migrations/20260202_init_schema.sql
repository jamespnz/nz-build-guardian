-- 1. CLEANUP
DROP TABLE IF EXISTS public.quality_checkpoints CASCADE;
DROP TABLE IF EXISTS public.projects CASCADE;
DROP TABLE IF EXISTS public.nzbc_references CASCADE;
DROP TYPE IF EXISTS public.audit_status CASCADE;

-- 2. ENUMS
CREATE TYPE public.audit_status AS ENUM ('Planning', 'Pending_Audit', 'Remedial', 'Shipped');

-- 3. TABLES
CREATE TABLE public.nzbc_references (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    clause_code text UNIQUE NOT NULL,
    title text NOT NULL,
    critical_audit_points jsonb NOT NULL,
    created_at timestamptz DEFAULT now()
);

CREATE TABLE public.projects (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name text NOT NULL,
    site_address text NOT NULL,
    current_state integer DEFAULT 1,
    created_at timestamptz DEFAULT now()
);

CREATE TABLE public.quality_checkpoints (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id uuid REFERENCES public.projects(id) ON DELETE CASCADE,
    nzbc_clause_id uuid REFERENCES public.nzbc_references(id),
    status public.audit_status DEFAULT 'Planning',
    ai_confidence_score numeric(3,2),
    failure_reason text,
    audit_payload jsonb, 
    evidence_url text,  
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

-- 4. ROW LEVEL SECURITY (Guardian Policy)
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quality_checkpoints ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable read access for all users" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Enable read access for all users" ON public.quality_checkpoints FOR SELECT USING (true);

-- 5. UPDATED_AT TRIGGER
CREATE OR REPLACE FUNCTION public.update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_checkpoint_modtime
    BEFORE UPDATE ON public.quality_checkpoints
    FOR EACH ROW
    EXECUTE FUNCTION public.update_timestamp();