import { Role } from "./role";

export type PlayerStatus =
  | "alive"
  | "dead"
  | "protected"
  | "blocked"
  | "silenced";

export interface Player {
  id: string;
  name: string;
  role: Role | null;
  status: PlayerStatus;
  votes: number;
  notes?: string;
  // Special role resources
  vigilanteBullets?: number; // تعداد تیرهای اسنایپر
  doctorProtections?: number; // تعداد محافظت‌های دکتر
}
