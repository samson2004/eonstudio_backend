import { pool } from './db.js';

export const initDb= async ()=>{
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
            id serial PRIMARY KEY,
            name TEXT,
            email TEXT UNIQUE)
            `);


        const result = await pool.query(`select COUNT(*) from users`);
        const count =parseInt(result.rows[0].count)
        if(count===0){
            await pool.query(`
                INSERT INTO users(name,email) VALUES
                ('John Doe','john@example.com'),
                ('Alice Smith','alice@example.com'),
                ('Bob Brown','bob@example.com'),
                ('Charlie Lee','charlie@example.com'),
                ('David Kim','david@example.com')
                `);

        console.log("Seed Data Inserted");
        }else{
            console.log("User data already exist,Skipping seed!")
        }
    } catch (error) {
        console.error(error);
    }
}
