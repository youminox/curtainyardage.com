import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-cy-token",
};

const STYLE =
  "Photorealistic editorial interior design and DIY drapery sewing photography in an American home, natural window daylight, authentic fabric textures, crisp optical lens depth. Strictly no text, no words, no letters, no numbers, no watermarks, no brand logos, no deformed hands.";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const openaiKey = Deno.env.get("OPENAI_API_KEY");
    if (!openaiKey) throw new Error("OPENAI_API_KEY not set in Supabase secrets");

    const token = req.headers.get("x-cy-token") || "";
    if (token !== "cy-img-2026") {
      return json({ ok: false, error: "unauthorized" }, 401);
    }

    const { slug, prompt, size } = await req.json();
    if (!slug || !prompt || !/^[a-z0-9-]+$/.test(slug)) {
      throw new Error("slug (a-z0-9-) and prompt are required");
    }

    const fullPrompt = `${prompt}. ${STYLE}`;
    const imgSize = size === "square" ? "1024x1024" : "1536x1024";

    const callOpenAI = async (model: string) => {
      const r = await fetch("https://api.openai.com/v1/images/generations", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${openaiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          prompt: fullPrompt,
          size: imgSize,
          quality: "medium",
          output_format: "webp",
          output_compression: 82,
          n: 1,
        }),
      });
      const j = await r.json().catch(() => ({}));
      return { status: r.status, j };
    };

    let b64Out = "";
    let modelUsed = "";
    const errors: string[] = [];

    for (const model of ["gpt-image-1.5", "gpt-image-2", "gpt-image-2-mini", "gpt-image-1"]) {
      let { status, j } = await callOpenAI(model);
      if (status === 429) {
        await sleep(2500);
        ({ status, j } = await callOpenAI(model));
      }
      const b64 = j?.data?.[0]?.b64_json;
      if (b64) {
        b64Out = b64;
        modelUsed = model;
        break;
      }
      const errMsg = String(j?.error?.message || status);
      const errCode = String(j?.error?.code || "");
      errors.push(`${model}: ${errMsg}`);
      if (
        errCode === "insufficient_quota" ||
        errCode === "billing_hard_limit_reached" ||
        /quota|billing/i.test(errMsg)
      ) {
        throw new Error(`OPENAI_BILLING_BLOCK: ${errMsg}`);
      }
    }

    if (!b64Out) throw new Error(errors.join(" | "));
    return json({ ok: true, slug, model: modelUsed, b64_json: b64Out });
  } catch (e) {
    return json({ ok: false, error: (e as Error).message }, 500);
  }
});
