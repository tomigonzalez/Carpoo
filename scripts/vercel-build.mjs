/**
 * Build de Vercel.
 *
 * - Genera el schema de deploy (agrega directUrl si hay conexión directa).
 * - Aplica migraciones SOLO en producción (VERCEL_ENV=production). En previews
 *   no tocamos la base para evitar mutar prod por accidente.
 * - Compila la app.
 *
 * Para un entorno de preview con su propia BD, setear MIGRATE_ON_BUILD="true".
 */
import { execSync } from "node:child_process";

const run = (cmd) => execSync(cmd, { stdio: "inherit" });

run("node scripts/preparar-postgres.mjs");
run("npx prisma generate --schema prisma/schema.postgres.prisma");

const vercelEnv = process.env.VERCEL_ENV; // production | preview | development
const forzarMigracion = process.env.MIGRATE_ON_BUILD === "true";
const debeMigrar = vercelEnv === "production" || forzarMigracion;

if (debeMigrar) {
  console.log(`[deploy] Aplicando migraciones (VERCEL_ENV=${vercelEnv ?? "local"}).`);
  run("npx prisma migrate deploy --schema prisma/schema.postgres.prisma");
} else {
  console.log(
    `[deploy] Salteando migraciones (VERCEL_ENV=${vercelEnv ?? "local"}). Solo se aplican en producción o con MIGRATE_ON_BUILD=true.`,
  );
}

run("npx next build");
