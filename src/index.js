// Worker: phục vụ app + lưu tiến độ của cả nhà (Durable Object, không cần tạo kho thủ công)
import { DurableObject } from "cloudflare:workers";

export class DataStore extends DurableObject {
  async fetch(request) {
    if (request.method === "GET") {
      const v = await this.ctx.storage.get("family");
      return Response.json(v ?? null, { headers: { "cache-control": "no-store" } });
    }
    if (request.method === "PUT") {
      const text = await request.text();
      if (text.length > 1_000_000) return new Response("Dữ liệu quá lớn", { status: 413 });
      let v;
      try { v = JSON.parse(text); } catch { return new Response("JSON không hợp lệ", { status: 400 }); }
      if (!v || typeof v !== "object" || !v.profiles) return new Response("Thiếu profiles", { status: 400 });
      await this.ctx.storage.put("family", v);
      return Response.json({ ok: true });
    }
    return new Response("Method not allowed", { status: 405 });
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/data") {
      const stub = env.DATA.get(env.DATA.idFromName("family"));
      return stub.fetch(request);
    }
    return env.ASSETS.fetch(request);
  },
};
