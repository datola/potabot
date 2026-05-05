import { getStore } from "@netlify/blobs";

const headers = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store, max-age=0",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS"
};

const initialState = {
  text: "",
  messageTs: 0,
  soundType: "r2d2ish",
  soundTs: 0,
  geolocateTs: 0,
  updatedAt: 0
};

export default async (request) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers });
  }

  const store = getStore({ name: "potabot-control-state", consistency: "strong" });
  const current = (await store.get("state", { type: "json", consistency: "strong" })) || initialState;

  if (request.method === "GET") {
    return new Response(JSON.stringify(current), { status: 200, headers });
  }

  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers });
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON" }), { status: 400, headers });
  }

  const now = Date.now();
  const next = { ...current, updatedAt: now };

  if (body.action === "message") {
    next.text = String(body.text || "").slice(0, 2000);
    next.messageTs = Number(body.ts || now);
  } else if (body.action === "sound") {
    next.soundType = body.soundType || "r2d2ish";
    next.soundTs = Number(body.ts || now);
  } else if (body.action === "geolocate") {
    next.geolocateTs = Number(body.ts || now);
  } else {
    return new Response(JSON.stringify({ error: "Unknown action" }), { status: 400, headers });
  }

  await store.setJSON("state", next);
  return new Response(JSON.stringify(next), { status: 200, headers });
};
