import { NextResponse } from "next/server";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function GET(
  _: Request,
  { params }: { params: Promise<{ tipo: string }> }
) {
  const { tipo } = await params;

  const { rows } = await pool.query(
    "SELECT id, nombre FROM listas WHERE tipo = $1 ORDER BY nombre",
    [tipo]
  );

  return NextResponse.json(rows);
}
