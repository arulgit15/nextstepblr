import { NextResponse } from "next/server";
import {
  addNewsletterSubscriber,
  deleteNewsletterSubscriber,
  listNewsletterSubscribers,
} from "@/lib/cms";
import { newsletterSchema } from "@/lib/validation";
import { withAdmin } from "@/lib/api-helpers";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Valid email required" },
        { status: 400 }
      );
    }
    const subscriber = await addNewsletterSubscriber(
      parsed.data.email,
      parsed.data.source
    );
    return NextResponse.json({ ok: true, subscriber }, { status: 201 });
  } catch (err) {
    console.error("[Newsletter POST Error]", err);
    return NextResponse.json(
      { error: "Unable to subscribe right now" },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  return withAdmin("viewer", async () => {
    const { searchParams } = new URL(req.url);
    const format = searchParams.get("format");
    const subscribers = await listNewsletterSubscribers();

    if (format === "csv") {
      const csv = [
        "ID,Email,Source,Status,Created At",
        ...subscribers.map(
          (s) =>
            `"${s.id}","${s.email}","${s.source}","${s.status}","${s.createdAt}"`
        ),
      ].join("\n");
      return new NextResponse(csv, {
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="nextstep-subscribers.csv"`,
        },
      });
    }

    return NextResponse.json({ subscribers });
  });
}

export async function DELETE(req: Request) {
  return withAdmin("admin", async () => {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Subscriber id required" }, { status: 400 });
    }
    await deleteNewsletterSubscriber(id);
    return NextResponse.json({ ok: true });
  });
}
