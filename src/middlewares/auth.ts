import type { NextFunction, Request, Response } from "express";
import { errorResponse } from "../utils/errorResponse";
import { error } from "node:console";
import jwt, { type JwtPayload } from "jsonwebtoken"
import config from "../config/config";
import { pool } from "../db";
import type { UserRole } from "../types";

const auth = (...roles: UserRole[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const token = req.headers.authorization;
            if (!token) {
                errorResponse(res, 401, "Unauthorized access!!", error);
            }
            const decoded = jwt.verify(token as string, config.secret as string) as JwtPayload

            const userData = await pool.query(`
            SELECT * FROM users WHERE email=$1
    `, [decoded.email])
            const user = userData.rows[0]

            if (userData.rows.length == 0) {
                return errorResponse(res, 404, "User not found!", error)
            }
            if (!user?.is_active) {
                return errorResponse(res, 403, "Forbidden !!", error)
            }

            // console.log(roles);
            if (roles.length && !roles.includes(user.role)) {
                return errorResponse(res, 403, "Access denied!", );
            }

            req.user = decoded;

            next();

        } catch (error) {
            next(error)
        }
    }
}

export default auth