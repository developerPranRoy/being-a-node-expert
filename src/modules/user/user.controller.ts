import type { Request, Response } from "express";
import { userService } from "./user.service";
import { successResponse } from "../../utils/succesResponse";
import { errorResponse } from "../../utils/errorResponse";

const getUsers = async (req: Request, res: Response) => {
  try {
    const result = await userService.getUsersDB();
    return successResponse(res, 200, "Users retrieved successfully", result)
  } catch (error: any) {
    return errorResponse(res, 500, "User not found", error.message)
  }
};

const getUser = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  try {
    const result = await userService.getUserDb(id);
    if (result.rows.length > 0) {
      return successResponse(res, 200, "User retrived succesfully", result.rows[0])
    } else {
      return errorResponse(res, 404, "User not found!",)
    }
  } catch (error: any) {
    return errorResponse(res, 500, "Somthing wrong", error.message)
  }
};

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.createUserDB(req.body);
    return successResponse(res, 201, "User created successfully", result.rows[0])
  } catch (error: any) {
    return errorResponse(res, 500, "User not created", error.message)
  }
};

const deleteUser = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  try {
    const result = await userService.deleteUserDb(id);

    if (result.rows.length > 0) {
      return successResponse(res, 200, "User not found",)
    } else {
      return errorResponse(res, 200, "User deleted successfully")
    }
  } catch (error: any) {
    return errorResponse(res, 500, "Failed to delete user", error.message)
  }
};

const updateUser = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  try {
    const result = await userService.updateUserDB(id, req.body);

    if (result.rows.length > 0) {
      return successResponse(res, 200, "User updated successfully!", result.rows[0],);
    } else {
      return errorResponse(res, 404, "User not found!");
    }
  } catch (error: any) {
    return errorResponse(res, 500, "Something went wrong!", error.message);
  }
};

export const userController = {
  getUsers,
  createUser,
  getUser,
  deleteUser,
  updateUser,
};
