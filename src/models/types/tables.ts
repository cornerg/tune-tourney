import type { RoundStatusIndex } from "./RoundStatus.ts";
import type { MusicPlatformKey } from "./MusicPlatform.ts";

export type Round = {
  id: string;
  created_at: string;
  updated_at: string;
  title: string;
  description: string | null;
  status: RoundStatusIndex;
  tourney_id?: string | null;
};

export type Submission = {
  id: string;
  created_at: string;
  media_id?: string;
  user_id?: string | null; // Returned as NULL during voting phase
  round_id?: string;
  comment?: string;
  platform?: MusicPlatformKey;
};

export type Tourney = {
  id: string;
  created_at: string;
  created_by?: string | null;
  title?: string;
  description?: string;
  round_count?: number;
  invite_member_id?: string;
  invite_organizer_id?: string;
};

export type TourneyUser = {
  id: string;
  created_at: string;
  is_owner: boolean;
  tourney_id?: string;
  user_id?: string;
};

export type User = {
  id: string;
  created_at: string;
  name?: string | null;
  avatar?: string | null;
};

export type Vote = {
  id: string;
  created_at: string;
  score: number;
  comment: string | null;
  user_id?: string | null;
  submission_id?: string | null;
  round_id?: string;
};
