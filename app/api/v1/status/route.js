import database from "infra/database.js";

export async function GET() {
  const updatedAt = new Date().toISOString();

  const versaoResultado = await database.query("SHOW server_version;");
  const maxConexoesResultado = await database.query("SHOW max_connections;");
  const conexoesAbertasResultado = await database.query({
    text: "SELECT count(*)::int AS total FROM pg_stat_activity WHERE datname = $1;",
    values: [process.env.POSTGRES_DB],
  });

  return Response.json({
    updated_at: updatedAt,
    dependencies: {
      database: {
        version: "16.0", // ERRO PROPOSITAL: versão errada do banco
        max_connections: Number(maxConexoesResultado.rows[0].max_connections),
        opened_connections: conexoesAbertasResultado.rows[0].total,
      },
    },
  });
}
