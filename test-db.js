const mariadb = require('mariadb');
require('dotenv').config();

async function test() {
  const url = new URL(process.env.DATABASE_URL);
  const password = decodeURIComponent(url.password);
  console.log('Connecting with:', {
    host: url.hostname,
    port: parseInt(url.port || '3306', 10),
    user: url.username,
    password: password,
    database: url.pathname.substring(1)
  });

  const pool = mariadb.createPool({
    host: url.hostname,
    port: parseInt(url.port || '3306', 10),
    user: url.username,
    password: password,
    database: url.pathname.substring(1),
    connectionLimit: 1
  });

  try {
    const conn = await pool.getConnection();
    console.log('Connected!');
    const res = await conn.query('SELECT 1');
    console.log(res);
    conn.release();
  } catch (err) {
    console.error('Failed:', err);
  } finally {
    pool.end();
  }
}

test();
