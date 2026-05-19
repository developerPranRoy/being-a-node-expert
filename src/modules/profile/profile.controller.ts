import type { Request, Response } from "express";
import { profileService } from "./profile.service";
import { errorResponse } from "../../utils/errorResponse";
import { successResponse } from "../../utils/succesResponse";

const createProfile = async (req: Request, res: Response) => {
  try {
    const result = await profileService.createProfileDB(req.body);
    return successResponse(res, 201, "Profile created successfully", result.rows[0],
    );
  } catch (error: any) {
    return errorResponse(res, 500, "Somthing went wrong!", error.message);
  }
};

export const profileController = {
  createProfile,
};
