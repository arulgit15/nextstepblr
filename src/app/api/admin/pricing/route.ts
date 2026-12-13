import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import {
  deletePricingPlan,
  listPricingPlans,
  syncDefaultPricingCatalogue,
  upsertPricingPlan,
} from "@/lib/cms";
import { withAdmin } from "@/lib/api-helpers";

export async function GET() {
  return withAdmin("viewer", async () => {
    return NextResponse.json({ plans: await listPricingPlans(true) });
  });
}

export async function POST(req: Request) {
  return withAdmin("editor", async () => {
    const body = await req.json();
    if (body?.action === "sync") {
      const plans = await syncDefaultPricingCatalogue();
      revalidateTag("cms");
      revalidatePath("/");
      revalidatePath("/pricing");
      return NextResponse.json({ plans });
    }
    const plan = await upsertPricingPlan(body.data);
    revalidateTag("cms");
    revalidatePath("/");
    revalidatePath("/pricing");
    return NextResponse.json({ plan }, { status: 201 });
  });
}

export async function PUT(req: Request) {
  return withAdmin("editor", async () => {
    const body = await req.json();
    const plan = await upsertPricingPlan(body.data);
    revalidateTag("cms");
    revalidatePath("/");
    revalidatePath("/pricing");
    return NextResponse.json({ plan });
  });
}

export async function DELETE(req: Request) {
  return withAdmin("admin", async () => {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "ID required" }, { status: 400 });
    }
    await deletePricingPlan(id);
    revalidateTag("cms");
    revalidatePath("/");
    revalidatePath("/pricing");
    return NextResponse.json({ ok: true });
  });
}
