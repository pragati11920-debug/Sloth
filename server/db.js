import pg from "pg";

// a "pool" keeps a few database connections open and reuses them
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL, // read from .env 🔐
  ssl: { rejectUnauthorized: false },         // Supabase requires SSL
});

export default pool;