import type { ProfileGender } from "../../types";

export interface IProfile {
    id?: number;
    user_id: number;
    bio: string;
    address: string;
    gender: ProfileGender
    created_at?: Date;
}
