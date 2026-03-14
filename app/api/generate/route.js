import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { createGenerationRecord } from "@/lib/data";

export async function POST(request) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ error: "Please log in to generate tests." }, { status: 401 });
  }

  const { url, framework, language } = await request.json();

  if (!url || !framework || !language) {
    return NextResponse.json({ error: "URL, framework, and language are required." }, { status: 400 });
  }

  const record = await createGenerationRecord({
    user,
    url,
    framework,
    language
  });

  return NextResponse.json(record);
}
