import { Pool } from 'pg'
import dotenv from "dotenv"

dotenv.config();

const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
    })
  : new Pool({
      user: process.env.DB_USER,
      host: process.env.DB_HOST,
      database: process.env.DB_NAME,
      password: process.env.DB_PASSWORD,
      port: Number(process.env.DB_PORT),
    });

pool.on('error', (err) => {
  console.error('Unexpected PostgreSQL client error', err)
  process.exit(-1)
})

export default pool;
