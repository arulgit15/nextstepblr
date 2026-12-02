import { getDb } from "../src/lib/db/sqlite-db";
import { getDashboardOverview } from "../src/lib/cms";

async function main() {
  getDb();
  const overview = await getDashboardOverview();
  console.log("Database initialized and seeded successfully:", overview);
}

main().catch((err) => {
  console.error("Failed to seed:", err);
  process.exit(1);
});
