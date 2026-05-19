import { pool } from "../../db";
import type { IProfile } from "./porfile.interface";

const createProfileDB = async (payload: IProfile) => {
  const { user_id, bio, address, gender } = payload;
  const user = await pool.query(
    `
    SELECT * FROM users WHERE id=$1
    `,
    [user_id],
  );
  if (user.rows.length === 0) {
    throw new Error("User not exist!");
  }
  const result = await pool.query(
    `
    INSERT INTO profiles (user_id, bio, address, gender)
    VALUES ($1, $2, $3, $4)
    RETURNING *
    `,
    [user_id, bio, address, gender],
  );
  return result;
};

export const profileService = {
  createProfileDB,
};
