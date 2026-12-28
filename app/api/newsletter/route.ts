import { NextRequest, NextResponse } from "next/server";
import { flexiFetch } from "lib/flexi/client";

export async function POST(req: NextRequest) {
  const orgSlug = req.headers.get("x-org-slug");
  if (!orgSlug) {
    return NextResponse.json({ error: "Missing org slug" }, { status: 400 });
  }

  try {
    const body = await req.json();
    const data = await flexiFetch("/storefront/newsletter", {
      method: "POST",
      orgSlug,
      body,
    });
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Failed to subscribe" },
      { status: err?.status || 500 },
    );
  }
}