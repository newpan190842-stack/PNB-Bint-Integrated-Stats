// Public anonymous page-open counter. Deploy only after SQL and billing review.
// Set verify_jwt=false for THIS function only. Server credentials never enter browser.
const origin = "https://pnb-bint-integrated-stats.netlify.app";
const headers = { "Access-Control-Allow-Origin": origin, "Cache-Control": "no-store", "Vary": "Origin", "Content-Type": "application/json" };
const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers });
Deno.serve(async (req: Request) => {
  if (req.headers.get("origin") !== origin) return reply({error:"forbidden"},403);
  if (req.method !== "POST") return reply({error:"method_not_allowed"},405);
  if (Deno.env.get("PNB_VISIT_COUNTER_ENABLED") !== "true") return reply({error:"disabled"},503);
  if ((await req.text()) !== "page-open") return reply({error:"invalid_request"},400);
  const base = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!base || !key) return reply({error:"unavailable"},503);
  try {
    const result = await fetch(base + "/rest/v1/rpc/pnb_record_page_open", {
      method:"POST",headers:{"apikey":key,"Authorization":"Bearer "+key,"Content-Type":"application/json"},body:"{}",
      signal:AbortSignal.timeout(3000)
    });
    if (!result.ok) return reply({error:"unavailable"},503);
    return reply(await result.json());
  } catch { return reply({error:"unavailable"},503); }
});
