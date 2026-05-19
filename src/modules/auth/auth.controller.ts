import type { Request, Response } from "express";
import { errorResponse } from "../../utils/errorResponse";
import { successResponse } from "../../utils/succesResponse";
import { authService } from "./auth.service";

const loginUser = async (req: Request, res: Response) => {
  try {
    const result = await authService.loginUserDB(req.body);
    const { refreshToken } = result;
    res.cookie("refresh_token", refreshToken, {
      secure: false,//in production true
      httpOnly: true,
      sameSite: "lax"
    })

    return successResponse(res, 201, "User login successfully!", {
      result,
    });
  } catch (error: any) {
    return errorResponse(res, 500, "", error.message);
  }
};

const refreshToken = async (req: Request, res: Response) => {
  try {
    const result = await authService.generateRefreshToken(req.cookies.refresh_token);///may issue
    return successResponse(res, 201, "Acces token generated!",
      result,
    );
  } catch (error: any) {
    return errorResponse(res, 500, "", error.message);
  }
}

export const authController = {
  loginUser,
  refreshToken,
};
