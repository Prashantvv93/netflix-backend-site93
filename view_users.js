const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false, // Ensure SSL is handled correctly (using env config)
    },
});

async function listUsers() {
    try {
        console.log('Connecting to database...');
        // Safely query all users but exclude the password for security
        const res = await pool.query('SELECT id, userid, username, email, phone, created_at FROM users ORDER BY created_at DESC');
        console.log('\n--- Registered Users ---');
        if (res.rows.length === 0) {
            console.log('No users found.');
        } else {
            console.table(res.rows);
        }
        console.log('------------------------\n');
        process.exit(0);
    } catch (err) {
        console.error('Error fetching users:', err);
        process.exit(1);
    }
}

listUsers();
