/**
 * Validación de variables de entorno.
 *
 * Falla rápido y con un mensaje claro si falta algo crítico. Se importa desde
 * módulos de servidor (db/session) para que el error aparezca al arrancar y no
 * en medio de una request con un stack críptico.
 */

function requerida(nombre: string, minimo = 1): string {
  const valor = process.env[nombre]?.trim();
  if (!valor || valor.length < minimo) {
    throw new Error(
      `Falta ${nombre} en el entorno (.env). Revisá .env.example para ver el formato.`,
    );
  }
  return valor;
}

function opcional(nombre: string): string | undefined {
  const valor = process.env[nombre]?.trim();
  return valor || undefined;
}

function urlPublica(): string {
  const configurada = opcional("APP_URL");
  if (configurada) return configurada;

  // Vercel expone la URL del deployment (preview o producción) sin protocolo.
  const vercelUrl = opcional("VERCEL_URL") ?? opcional("VERCEL_PROJECT_PRODUCTION_URL");
  if (vercelUrl) return `https://${vercelUrl}`;

  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "Falta APP_URL en el entorno. Configurala en Vercel (o en .env) con la URL pública de la app.",
    );
  }
  return "http://localhost:3000";
}

export const env = {
  DATABASE_URL: requerida("DATABASE_URL"),
  AUTH_SECRET: requerida("AUTH_SECRET", 16),
  APP_URL: urlPublica(),
  DEMO_LOGIN: process.env.DEMO_LOGIN === "true",
  NODE_ENV: process.env.NODE_ENV ?? "development",
} as const;
