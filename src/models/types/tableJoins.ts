import type { TourneyUser, User } from "./tables.ts";

export interface TourneyUserWithUser extends Omit<TourneyUser, "user_id"> {
  user_id?: User | null;
}
