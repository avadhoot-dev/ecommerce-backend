import "dotenv/config";
import { Pool } from "pg";
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

pool
  .query("SELECT NOW()")
  .then((result) => console.log(result.rows))
  .catch((error) => console.error(error));

export default pool;
