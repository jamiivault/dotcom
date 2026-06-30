import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { email } = await req.json();

  if (!email || typeof email !== "string") {
    return NextResponse.json({ message: "A valid email is required." }, { status: 400 });
  }

  const apiKey = process.env.LOOPS_API_KEY;
  const mailingListId = process.env.LOOPS_MAILING_LIST_ID;

  // ─────────────────────────────────────────────────────────────────────────────
  // To enable real email capture:
  // 1. Sign up at https://loops.so
  // 2. Create a mailing list (Audience → Lists)
  // 3. Copy your API key and mailing list ID into .env.local:
  //      LOOPS_API_KEY=your_key_here
  //      LOOPS_MAILING_LIST_ID=your_list_id_here
  // ─────────────────────────────────────────────────────────────────────────────

  if (!apiKey) {
    // Dev mode: just log and return success so the UI works without a key
    console.log(`[Waitlist] Email submitted (no API key configured): ${email}`);
    return NextResponse.json({ ok: true });
  }

  try {
    const body: Record<string, unknown> = {
      email,
      source: "waitlist",
    };
    if (mailingListId) {
      body.mailingLists = { [mailingListId]: true };
    }

    const res = await fetch("https://app.loops.so/api/v1/contacts/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return NextResponse.json(
        { message: data.message || "Failed to subscribe." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { message: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
