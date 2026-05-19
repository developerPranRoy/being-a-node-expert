import express, {} from "express";
import dotenv from "dotenv";
dotenv.config();
const app = express();
const port = config.port;
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));
import { Pool } from 'pg';
import config from "./config/index";
const pool = new Pool({
    connectionString: config.connectionString,
    ssl: {
        rejectUnauthorized: false,
    }
});
const initDB = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                email VARCHAR(100) UNIQUE NOT NULL,
                password TEXT NOT NULL,
                age INT,

                is_active BOOLEAN DEFAULT true,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log("Users table created successfully");
    }
    catch (error) {
        console.log(error);
    }
};
app.get('/', async (req, res) => {
    res.status(200).json({
        message: "express server",
        data: {}
    });
});
app.get('/api/users', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT * FROM users
            `);
        res.status(200).json({
            success: true,
            message: "Users retrived succesfully",
            data: result.rows
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
            error: error
        });
    }
});
app.get('/api/users/:id', async (req, res) => {
    const id = req.params.id;
    try {
        const result = await pool.query(`
             SELECT * FROM users WHERE id=$1
        `, [id]);
        if (result.rows.length > 0) {
            res.status(200).json({
                success: true,
                message: "User retrived succesfully",
                data: result.rows[0]
            });
        }
        else {
            res.status(404).json({
                success: false,
                message: "User not found!",
                data: {}
            });
        }
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
            error: error
        });
    }
});
app.post('/api/users', async (req, res) => {
    const { name, email, password, age, is_active } = req.body;
    try {
        const result = await pool.query(`INSERT INTO users (name, email, password, age, is_active)
   VALUES ($1, $2, $3, $4, $5)
   RETURNING *`, [name, email, password, age, is_active]);
        res.status(201).json({
            message: "Success",
            data: result.rows[0]
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message,
            error: error
        });
    }
});
app.put('/api/users/:id', async (req, res) => {
    const id = req.params.id;
    const { name, password, age, is_active } = req.body;
    try {
        const result = await pool.query(`UPDATE users
     SET 
        name = COALESCE($1, name),
        password = COALESCE($2, password),
        age = COALESCE($3, age),
        is_active = COALESCE($4, is_active)
     WHERE id = $5
     RETURNING *`, [name, password, age, is_active, id]);
        if (result.rows.length > 0) {
            res.status(200).json({
                succes: true,
                message: " User updated successfully!",
                data: result.rows[0]
            });
        }
        else {
            res.status(404).json({
                success: false,
                message: "User not found!",
            });
        }
    }
    catch (error) {
        res.status(404).json({
            success: false,
            message: "User not found!",
            error: error
        });
    }
});
app.delete('/api/users/:id', async (req, res) => {
    const id = req.params.id;
    try {
        const result = await pool.query(`
            DELETE FROM users WHERE id=$1
           RETURNING * `, [id]);
        if (result.rows.length > 0) {
            res.status(200).json({
                succes: true,
                message: " User Deleted successfully!",
            });
        }
        else {
            res.status(404).json({
                success: false,
                message: "User not found!",
            });
        }
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
            error: error
        });
    }
});
initDB();
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
//# sourceMappingURL=server.js.map