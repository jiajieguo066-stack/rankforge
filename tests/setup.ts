import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "data");
fs.mkdirSync(dir, { recursive: true });
process.env.DATABASE_PATH = path.join(dir, `test-${process.pid}.db`);
process.env.NEXT_PUBLIC_SITE_URL = "http://localhost:3000";
