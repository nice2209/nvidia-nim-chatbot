import { NextResponse } from "next/server";

export async function GET() {
  const apiKey = process.env.NVIDIA_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "NVIDIA_API_KEY not set" }, { status: 500 });
  }

  const res = await fetch("https://integrate.api.nvidia.com/v1/models", {
    headers: { Authorization: `Bearer ${apiKey}` },
    cache: "no-store",
  });

  if (!res.ok) {
    return NextResponse.json({ error: "Failed to fetch models" }, { status: res.status });
  }

  const data = await res.json();
  const models = (data.data ?? []).filter(
    (m: { id: string }) =>
      !m.id.includes("embed") &&
      !m.id.includes("rerank") &&
      !m.id.includes("tts") &&
      !m.id.includes("whisper")
  );
  return NextResponse.json(models);
}
