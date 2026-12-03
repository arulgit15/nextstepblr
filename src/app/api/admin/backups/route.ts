import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import {
  createBackupSnapshot,
  listBackups,
  restoreBackupSnapshot,
} from "@/lib/cms";
import { withAdmin } from "@/lib/api-helpers";

export async function GET() {
  return withAdmin("admin", async () => {
    return NextResponse.json({ backups: await listBackups() });
  });
}

export async function POST(req: Request) {
  return withAdmin("admin", async (user) => {
    const body = await req.json();
    if (body.action === "restore" && body.backupId) {
      const ok = await restoreBackupSnapshot(body.backupId);
      if (!ok) {
        return NextResponse.json(
          { error: "Backup snapshot not found" },
          { status: 404 }
        );
      }
      revalidateTag("cms");
      revalidatePath("/", "layout");
      return NextResponse.json({ ok: true });
    }

    const backup = await createBackupSnapshot(
      body.label || `Manual backup (${new Date().toLocaleDateString()})`,
      user.email
    );
    return NextResponse.json({ backup }, { status: 201 });
  });
}
