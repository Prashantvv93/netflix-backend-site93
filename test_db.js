const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false,
    },
});

async function testConnection() {
    try {
        console.log('Attempting to connect to:', process.env.DATABASE_URL.split('@')[1]); // Log host only for safety
        const res = await pool.query('SELECT NOW(), current_database()');
        console.log('Connection successful!');
        console.log('Time:', res.rows[0].now);
        console.log('Database:', res.rows[0].current_database);

        // Check users table columns
        const columns = await pool.query(`
      SELECT column_name 
      FROM information_schema.columns 
      WHERE table_name = 'netflix';
    `);
        console.log('Users table columns:', columns.rows.map(r => r.column_name));

        process.exit(0);
    } catch (err) {
        console.error('Connection failed:', err);
        process.exit(1);
    }
}

testConnection();
