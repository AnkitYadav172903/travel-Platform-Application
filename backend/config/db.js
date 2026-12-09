const pg = require('pg');

const connectDB = async () => {
    try {
        const pool = new pg.Pool({
            connectionString: process.env.POSTGRESQL_URL,
        });

        const conn = await pool.connect();
        console.log('PostgreSQL Connected Successfully');
        return pool;
    } catch (err) {
        console.error('Database Connection Failed:', err.message);
        process.exit(1); // Exit the process with failure
    }
};

module.exports = connectDB;









/*
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    connectionString: process.env.POSTGRESQL_URL
});

pool.connect()
    .then(client => {
        console.log('PostgreSQL Connected Successfully');
        client.release();
    })
    .catch(err => {
        console.error('Database Connection Failed:', err.message);
    });

module.exports = pool;
*/