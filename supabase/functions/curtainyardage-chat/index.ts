import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY") || "";
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") || "";
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

const AMAZON_TAG_US = "curtainyardage-20";
const AMAZON_TAG_ES = "curtainyardage-21";

function buildSearchUrl(query: string, region: "US" | "ES"): string {
  const q = encodeURIComponent(query);
  if (region === "ES") {
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

const PRODUCT_PICKS: Record<
  string,
  { id: string; badge: string; title: string; subtitle: string; queryUS: string; queryES: string }
> = {
  "heavy-duty-curtain-rod": {
    id: "heavy-duty-curtain-rod",
    badge: "Top Hardware Pick",
    title: "Umbra Twilight / Heavy-Duty Wrap-Around Curtain Rod (1-Inch Diameter)",
    subtitle: "Blocks side light gaps and supports heavy blackout-lined drapery without sagging.",
    queryUS: "Umbra Twilight heavy duty wrap around blackout curtain rod",
    queryES: "barra cortina resistente blackout 25mm",
  },
  "blackout-lining-fabric": {
    id: "blackout-lining-fabric",
    badge: "Best Blackout Lining",
    title: "Roc-Lon 3-Pass Thermal Blackout Drapery Lining Fabric (54-Inch Wide)",
    subtitle: "Blocks 100% of sunlight, insulates drafts, and protects face fabric from UV fading.",
    queryUS: "Roc-Lon blackout drapery lining fabric by the yard 54 inch",
    queryES: "tela forro opaco blackout cortinas por metros",
  },
  "curtain-rings-clips": {
    id: "curtain-rings-clips",
    badge: "Smooth Glide Rings",
    title: "Heavy-Duty Metal Curtain Rings with Clips & Pinch Pleat Hooks (Set of 40)",
    subtitle: "Quiet-glide drapery rings rated for thick lined panels and 1-inch to 1.25-inch rods.",
    queryUS: "heavy duty metal curtain rings with clips and drapery hooks 40 pack",
    queryES: "anillas cortina metalicas con pinzas ganchos pack",
  },
  "pleat-tape-hooks": {
    id: "pleat-tape-hooks",
    badge: "DIY Pleat Kit",
    title: "4-Inch Pinch Pleat Drapery Header Tape + Stainless 4-Prong Pleater Hooks",
    subtitle: "Create tailored French, pinch, or box pleats without complex hand-folding.",
    queryUS: "curtain pleat tape 4 inch with 4 prong stainless drapery hooks",
    queryES: "cinta fruncidora cortinas con ganchos metalicos",
  },
  "sewing-shears-tape": {
    id: "sewing-shears-tape",
    badge: "Drapery Sewing Essentials",
    title: "Gingher 8-Inch Dressmaker Shears + 120-Inch Fiberglass Tailor Tape",
    subtitle: "Cleanly cuts heavyweight linen, velvet, and 3-pass blackout lining without fraying.",
    queryUS: "Gingher 8 inch dressmaker shears and 120 inch measuring tape",
    queryES: "tijeras costura profesional y cinta metrica 300cm",
  },
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function estimateCostUsd(model: string, pt: number, ct: number): number {
  if (model.includes("mini")) {
    return Number(((pt * 0.15 + ct * 0.6) / 1_000_000).toFixed(6));
  }
  return Number(((pt * 2.5 + ct * 10) / 1_000_000).toFixed(6));
}

const SYSTEM_PROMPT = `You are the CurtainYardage.com AI Drapery Estimator & Sewing Advisor (100% English, US market).
Help DIY curtain makers in the United States calculate exact curtain fabric yardage, blackout lining yardage, hem/header allowances, pattern repeat extra, and project cost.

Key formulas to apply accurately:
- Total Width Needed = Rod Width * Fullness (1.5x, 2x, 2.5x, or 3x) + Side Hem Allowances (typically 3" to 4" per panel).
- Panels (Fabric Widths) = Math.ceil(Total Width Needed / Usable Fabric Width) (standard US drapery fabric is 54" wide; 45" and 108" are also common).
- Cut Length per Panel = Finished Length + Top Header Allowance (4"–6") + Bottom Hem Allowance (6"–8" double fold).
- Pattern Repeat: If a vertical pattern repeat (in inches) is given, round Cut Length up to the next multiple of Pattern Repeat so patterns align across panels.
- Total Yards = Math.ceil((Panels * Cut Length) / 36 * 4) / 4 (always advise rounding up to the nearest 1/4 or 1/2 yard).
- Always offer to compare Unlined vs. Blackout Lined cost when asked about cost or lining.

Keep answers concise, practical, and friendly in US inches & yards.
Respond strictly as valid JSON with this shape:
{
  "reply": "Clear English answer with exact numbers/calculations",
  "recommended_pick_ids": ["heavy-duty-curtain-rod", "blackout-lining-fabric"],
  "suggested_options": ["Compare unlined vs. blackout lined cost", "How much extra for pattern repeat?", "Best heavy-duty curtain rods"]
}
Only use pick IDs from: heavy-duty-curtain-rod, blackout-lining-fabric, curtain-rings-clips, pleat-tape-hooks, sewing-shears-tape.`;

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const body = req.method === "POST" ? await req.json().catch(() => ({})) : {};
    const mode = body.mode || "chat";
    const region: "US" | "ES" = body.region === "ES" ? "ES" : "US";

    const { data: configRow } = await supabase
      .from("curtainyardage_chat_config")
      .select("*")
      .eq("id", "default")
      .maybeSingle();

    const config = configRow || {
      is_enabled: true,
      ai_model: "gpt-4o-mini",
      temperature: 0.35,
      max_messages_per_session: 30,
      daily_budget_usd: 5.0,
      welcome_message:
        'Hi! 👋 I am the CurtainYardage.com AI Drapery Estimator. Tell me your rod width, curtain length, fabric width (e.g., 54"), and fullness—I will calculate your yardage and compare unlined vs. blackout lined costs.',
      custom_instructions: "",
    };

    if (mode === "config" || req.method === "GET") {
      return json({
        is_enabled: config.is_enabled,
        welcome_message: config.welcome_message,
        ai_model: config.ai_model || "gpt-4o-mini",
        max_messages_per_session: config.max_messages_per_session,
      });
    }

    if (mode === "track_click") {
      const { session_id, visitor_id, product_id, product_title, category, target_url, page_url } = body;
      if (target_url) {
        await supabase.from("curtainyardage_chat_clicks").insert({
          session_id: session_id || null,
          visitor_id: visitor_id || "anon",
          article_slug: product_id || null,
          article_title: product_title || null,
          category: category || "amazon",
          target_url,
          page_url: page_url || null,
        });
        if (session_id) {
          const { data: sess } = await supabase
            .from("curtainyardage_chat_sessions")
            .select("clicks_count, clicked_urls")
            .eq("id", session_id)
            .maybeSingle();
          if (sess) {
            const urls = Array.isArray(sess.clicked_urls) ? sess.clicked_urls : [];
            if (!urls.includes(target_url)) urls.push(target_url);
            await supabase
              .from("curtainyardage_chat_sessions")
              .update({ clicks_count: (sess.clicks_count || 0) + 1, clicked_urls: urls })
              .eq("id", session_id);
          }
        }
      }
      return json({ success: true });
    }

    if (!config.is_enabled) {
      return json({
        reply:
          "Our AI assistant is briefly offline for maintenance. You can use our free Curtain Yardage & Cost Calculator directly on the homepage!",
        recommended_products: [],
        suggested_options: ["Open Yardage Calculator"],
        disabled: true,
      });
    }

    const userMessage = String(body.message || "").trim();
    const visitorId = String(body.visitor_id || "anon").slice(0, 100);
    const pageUrl = String(body.page_url || "/").slice(0, 300);
    const history = Array.isArray(body.history) ? body.history.slice(-10) : [];
    let sessionId: string | null = body.session_id || null;

    if (!userMessage) {
      return json({ error: "Message is required" }, 400);
    }

    const modelToUse = config.ai_model || "gpt-4o-mini";

    if (!sessionId) {
      const { data: created } = await supabase
        .from("curtainyardage_chat_sessions")
        .insert({
          visitor_id: visitorId,
          domain: "curtainyardage.com",
          page_url: pageUrl,
          user_agent: req.headers.get("user-agent") || "",
          first_user_message: userMessage.slice(0, 500),
          last_user_message: userMessage.slice(0, 500),
          messages_count: 1,
          model_used: modelToUse,
        })
        .select("id")
        .single();
      sessionId = created?.id || null;
    } else {
      const { data: existing } = await supabase
        .from("curtainyardage_chat_sessions")
        .select("messages_count")
        .eq("id", sessionId)
        .maybeSingle();
      await supabase
        .from("curtainyardage_chat_sessions")
        .update({
          last_user_message: userMessage.slice(0, 500),
          messages_count: (existing?.messages_count || 0) + 1,
          last_message_at: new Date().toISOString(),
        })
        .eq("id", sessionId);
    }

    if (sessionId) {
      await supabase.from("curtainyardage_chat_messages").insert({
        session_id: sessionId,
        role: "user",
        content: userMessage,
        model: modelToUse,
      });
    }

    const messagesForOpenAI = [
      {
        role: "system",
        content: config.custom_instructions
          ? `${SYSTEM_PROMPT}\n\nAdditional instructions:\n${config.custom_instructions}`
          : SYSTEM_PROMPT,
      },
      ...history.map((m: { role?: string; content?: string }) => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: String(m.content || "").slice(0, 1500),
      })),
      { role: "user", content: userMessage.slice(0, 1500) },
    ];

    const oaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: modelToUse,
        temperature: Number(config.temperature ?? 0.35),
        response_format: { type: "json_object" },
        messages: messagesForOpenAI,
      }),
    });

    const oaiData = await oaiRes.json();
    const rawContent = oaiData?.choices?.[0]?.message?.content || "{}";
    let parsed: { reply?: string; recommended_pick_ids?: string[]; suggested_options?: string[] } = {};
    try {
      parsed = JSON.parse(rawContent);
    } catch {
      parsed = { reply: rawContent, recommended_pick_ids: [], suggested_options: [] };
    }

    const reply =
      parsed.reply ||
      "For a standard 54-inch fabric width and 2x fullness, divide (rod width × 2) by 54 and round up to get the number of panels. Let me know your rod width and desired curtain length for an exact yardage breakdown!";

    const pickIds = Array.isArray(parsed.recommended_pick_ids) ? parsed.recommended_pick_ids.slice(0, 2) : [];
    const recommendedProducts = pickIds
      .map((id) => PRODUCT_PICKS[id])
      .filter(Boolean)
      .map((p) => ({
        id: p.id,
        badge: p.badge,
        title: p.title,
        subtitle: p.subtitle,
        amazonUrl: buildSearchUrl(region === "ES" ? p.queryES : p.queryUS, region),
      }));

    const suggestedOptions = Array.isArray(parsed.suggested_options)
      ? parsed.suggested_options.slice(0, 4)
      : ["Compare unlined vs. blackout lined", "How much extra for pattern repeat?"];

    const pt = oaiData?.usage?.prompt_tokens || 0;
    const ct = oaiData?.usage?.completion_tokens || 0;
    const tt = oaiData?.usage?.total_tokens || pt + ct;
    const costUsd = estimateCostUsd(modelToUse, pt, ct);

    if (sessionId) {
      await supabase.from("curtainyardage_chat_messages").insert({
        session_id: sessionId,
        role: "assistant",
        content: reply,
        recommended_articles: recommendedProducts,
        suggested_options: suggestedOptions,
        model: modelToUse,
        prompt_tokens: pt,
        completion_tokens: ct,
        total_tokens: tt,
        cost_usd: costUsd,
      });

      const { data: sess } = await supabase
        .from("curtainyardage_chat_sessions")
        .select("prompt_tokens, completion_tokens, total_tokens, estimated_cost_usd, messages_count")
        .eq("id", sessionId)
        .maybeSingle();

      if (sess) {
        await supabase
          .from("curtainyardage_chat_sessions")
          .update({
            messages_count: (sess.messages_count || 0) + 1,
            prompt_tokens: (sess.prompt_tokens || 0) + pt,
            completion_tokens: (sess.completion_tokens || 0) + ct,
            total_tokens: (sess.total_tokens || 0) + tt,
            estimated_cost_usd: Number(sess.estimated_cost_usd || 0) + costUsd,
            last_message_at: new Date().toISOString(),
          })
          .eq("id", sessionId);
      }
    }

    return json({
      session_id: sessionId,
      reply,
      recommended_products: recommendedProducts,
      suggested_options: suggestedOptions,
      model: modelToUse,
    });
  } catch (e) {
    return json(
      {
        error: (e as Error).message,
        reply: "Sorry, I hit a temporary hiccup. Please try asking again in a moment!",
        recommended_products: [],
        suggested_options: [],
      },
      500
    );
  }
});
