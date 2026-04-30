import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // Prisma CLI (migrate, db push, etc.) needs a direct TCP URL — same role as schema `directUrl` in v6.
    url: env("DIRECT_URL"),
  },
});
