import { NextResponse } from "next/server";
import { getDashboardOverview } from "@/lib/cms";
import { withAdmin } from "@/lib/api-helpers";

export async function GET() {
  return withAdmin("viewer", async () => {
    const overview = await getDashboardOverview();
    return NextResponse.json({ overview });
  });
}
