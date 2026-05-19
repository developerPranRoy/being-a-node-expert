import type { Response } from "express";
import { pool } from "../../db";
import type { IUser } from "./user.interface";
import bcrypt from "bcrypt";

const getUsersDB = async () => {
  const result = await pool.query(`
      SELECT * FROM users
  `);
  return result.rows;
};

const getUserDb = async (id: number) => {
  const result = await pool.query(
    `
             SELECT * FROM users WHERE id=$1
        `,
    [id],
  );
  return result;
};
const deleteUserDb = async (id: Number) => {
  const result = await pool.query(
    `
            DELETE FROM users WHERE id=$1
           RETURNING * `,
    [id],
  );
  return result;
};

const createUserDB = async (payload: IUser) => {
  const { name, email, password, age, is_active, role } = payload;

  const hashPassword = await bcrypt.hash(password, 16);

  const result = await pool.query(
    `INSERT INTO users (name, email, password, age, role, is_active)
   VALUES ($1, $2, $3, $4, COALESCE($5,'user'),$6 )
   RETURNING *`,
    [name, email, hashPassword, age, role, is_active],
  );
  delete result.rows[0].password;

  return result;
};

const updateUserDB = async (id: number, payload: Partial<IUser>) => {
  const { name, password, age, is_active } = payload;

  const hashPassword = await bcrypt.hash(password as string, 16);

  const result = await pool.query(
    `UPDATE users
     SET 
        name = COALESCE($1, name),
        password = COALESCE($2, password),
        age = COALESCE($3, age),
        is_active = COALESCE($4, is_active)
     WHERE id = $5
     RETURNING *`,
    [name, hashPassword, age, is_active, id],
  );
  delete result.rows[0].password;
  return result;
};

export const userService = {
  getUsersDB,
  createUserDB,
  getUserDb,
  deleteUserDb,
  updateUserDB,
};
