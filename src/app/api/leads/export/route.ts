import { NextResponse } from "next/server";
import { listLeads } from "@/lib/cms";
import { withAdmin } from "@/lib/api-helpers";

function csvCell(val: string) {
  const escaped = val.replace(/"/g, '""');
  return `"${escaped}"`;
}

export async function GET() {
  return withAdmin("viewer", async () => {
    const leads = await listLeads();
    const header = [
      "ID",
      "Name",
      "Email",
      "Phone",
      "Company",
      "Service Interest",
      "Source",
      "Status",
      "Message",
      "Internal Notes",
      "Created At",
    ].join(",");

    const rows = leads.map((l) =>
      [
        l.id,
        l.name,
        l.email,
        l.phone,
        l.company,
        l.serviceInterest,
        l.source,
        l.status,
        l.message,
        l.internalNotes,
        l.createdAt,
      ]
        .map((c) => csvCell(String(c || "")))
        .join(",")
    );

    const csv = [header, ...rows].join("\n");
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="nextstep-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  });
}
