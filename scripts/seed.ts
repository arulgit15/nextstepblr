import { getDb } from "../src/lib/db/sqlite-db";
import { getDashboardOverview } from "../src/lib/cms";

getDb();
const overview = getDashboardOverview();
console.log("Database initialized and seeded successfully:", overview);
