import { NextResponse } from "next/server";

/**
 * Healthcheck simple para monitoreo/deploy.
 * Responde 200 si la app está viva. No toca la base de datos a propósito:
 * así distingue "el proceso responde" de "la BD está caída" (eso se puede
 * agregar después como chequeo aparte).
 */
export async function GET() {
  return NextResponse.json({ ok: true, service: "carpoo" });
}
