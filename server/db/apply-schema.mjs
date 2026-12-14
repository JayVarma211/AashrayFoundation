/**
 * Applies db/schema.sql to the database in DATABASE_URL.
 *
 *   npm run db:schema
 *
 * Statements are split on semicolons that sit outside $$ function bodies, so
 * the file stays a single readable source of truth.
 */
import { readFile } from "node:fs/promises";
import { neon } from "@neondatabase/serverless";

if (!process.env.MIGRATION_DATABASE_URL && !process.env.DATABASE_URL) {
  console.error("Set MIGRATION_DATABASE_URL (owner role) or DATABASE_URL.");
  process.exit(1);
}

function splitStatements(input) {
  const statements = [];
  let current = "";
  let inDollar = false;
  let inLineComment = false;

  for (let i = 0; i < input.length; i += 1) {
    const char = input[i];
    const next = input[i + 1];

    if (inLineComment) {
      current += char;
      if (char === "\n") inLineComment = false;
      continue;
    }

    if (!inDollar && char === "-" && next === "-") {
      inLineComment = true;
      current += char;
      continue;
    }

    if (char === "$" && next === "$") {
      inDollar = !inDollar;
      current += "$$";
      i += 1;
      continue;
    }

    if (char === ";" && !inDollar) {
      if (current.trim()) statements.push(current.trim());
      current = "";
      continue;
    }

    current += char;
  }

  if (current.trim()) statements.push(current.trim());
  return statements;
}

const sql = neon(process.env.MIGRATION_DATABASE_URL || process.env.DATABASE_URL);
const schema = await readFile(new URL("./schema.sql", import.meta.url), "utf8");
const statements = splitStatements(schema);

console.log(`Applying ${statements.length} statements…`);

for (const statement of statements) {
  const preview = statement.replace(/\s+/g, " ").slice(0, 70);
  try {
    await sql.query(statement);
    console.log(`  ok  ${preview}`);
  } catch (error) {
    console.error(`  FAIL ${preview}\n${error.message}`);
    process.exit(1);
  }
}

console.log("Schema is up to date.");
