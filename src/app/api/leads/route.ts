import { NextResponse } from "next/server";
import { createLead, listLeads } from "@/lib/cms";
import { leadSubmissionSchema } from "@/lib/validation";
import { withAdmin } from "@/lib/api-helpers";

// Simple in-memory rate limit per IP for public lead submission
const submissionWindow = new Map<string, number[]>();

export async function POST(req: Request) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const now = Date.now();
    const recent = (submissionWindow.get(ip) || []).filter(
      (t) => now - t < 60_000
    );
    if (recent.length >= 8) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = leadSubmissionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please check your form details." },
        { status: 400 }
      );
    }

    // If honeypot field was filled by a bot, silently pretend success
    if (parsed.data.website_hp) {
      return NextResponse.json({ ok: true, id: "ignored" }, { status: 201 });
    }

    recent.push(now);
    submissionWindow.set(ip, recent);

    const lead = await createLead({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      company: parsed.data.company,
      serviceInterest: parsed.data.serviceInterest,
      message: parsed.data.message,
      source: parsed.data.source,
    });

    return NextResponse.json({ ok: true, lead }, { status: 201 });
  } catch (err) {
    console.error("[Leads POST Error]", err);
    return NextResponse.json(
      { error: "Failed to save enquiry." },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  return withAdmin("viewer", async () => {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status") || undefined;
    const search = searchParams.get("search") || undefined;
    const leads = await listLeads({ status, search });
    return NextResponse.json({ leads });
  });
}
