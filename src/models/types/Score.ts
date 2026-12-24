import type { User } from "./tables.ts";

export interface Score {
  user: User;
  score: number;
}
