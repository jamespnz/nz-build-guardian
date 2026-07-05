import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { createClient } from "npm:@supabase/supabase-js@2"
import { GoogleGenerativeAI } from "npm:@google/generative-ai@0.2.1"

const genAI = new GoogleGenerativeAI(Deno.env.get("GEMINI_API_KEY")!);
const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

Deno.serve(async (req) => {
  const { image_base64, checkpoint_id } = await req.json();

  // 1. Retrieve the NZBC Reference for this checkpoint
  const { data: checkpoint } = await supabase
    .from('quality_checkpoints')
    .select('nzbc_references(critical_audit_points)')
    .eq('id', checkpoint_id)
    .single();

  const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });
  
  // 2. Multimodal Audit Prompt
  const prompt = `
    Perform a structural audit based on NZBC B1/AS1. 
    Audit Requirements: ${JSON.stringify(checkpoint.nzbc_references.critical_audit_points)}
    
    Instructions:
    - Verify mesh overlap is visible and exceeds 225mm.
    - Check for DPM continuity (no holes or uncovered earth).
    - Return a JSON object: { "pass": boolean, "confidence": 0-1.0, "reason": string }
  `;

  const result = await model.generateContent([
    prompt,
    { inlineData: { data: image_base64, mimeType: "image/jpeg" } }
  ]);

  const verdict = JSON.parse(result.response.text());

  // 3. The "Guardian" Update: Lock the state in the DB
  await supabase
    .from('quality_checkpoints')
    .update({
      status: verdict.pass ? 'Shipped' : 'Remedial',
      ai_confidence_score: verdict.confidence,
      failure_reason: verdict.pass ? null : verdict.reason,
      audit_payload: verdict
    })
    .eq('id', checkpoint_id);

  return new Response(JSON.stringify(verdict), { headers: { "Content-Type": "application/json" } });
});