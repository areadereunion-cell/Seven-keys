import { NextResponse } from "next/server";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

/* ======================
   GET → UNA LISTA
====================== */
export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  const result = await pool.query(
    "SELECT * FROM listas WHERE id = $1",
    [id]
  );

  if (result.rowCount === 0) {
    return NextResponse.json(
      { error: "Lista no encontrada" },
      { status: 404 }
    );
  }

  return NextResponse.json(result.rows[0]);
}

/* ======================
   DELETE → BORRAR LISTA
====================== */
export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  // 🔥 Opcional pero recomendado: borrar items primero
  await pool.query(
    "DELETE FROM lista_items WHERE lista_id = $1",
    [id]
  );

  await pool.query(
    "DELETE FROM listas WHERE id = $1",
    [id]
  );

  return NextResponse.json({ ok: true });
}
