import mysql from "mysql2";
import dotenv from "dotenv";

dotenv.config();

// Use a pool instead of a single connection
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "",           // your current user
  password: process.env.DB_PASSWORD || "", // your current password
  database: process.env.DB_NAME || "",
  port: Number(process.env.DB_PORT) || 3307,
  waitForConnections: true,
  connectionLimit: 10,   // up to 10 simultaneous connections
  queueLimit: 0,
});

// Use promise-based pool for async/await
const db = pool.promise();

export default db;
