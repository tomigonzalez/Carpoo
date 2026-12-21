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

export const env = {
  DATABASE_URL: requerida("DATABASE_URL"),
  AUTH_SECRET: requerida("AUTH_SECRET", 16),
  // En producción es obligatoria; en dev/local usamos localhost por comodidad.
  APP_URL:
    opcional("APP_URL") ??
    (process.env.NODE_ENV === "production"
      ? requerida("APP_URL")
      : "http://localhost:3000"),
  DEMO_LOGIN: process.env.DEMO_LOGIN === "true",
  NODE_ENV: process.env.NODE_ENV ?? "development",
} as const;
