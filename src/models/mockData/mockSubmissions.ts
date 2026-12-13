import type { Submission } from "../types/tables.ts";

export const MOCK_SUBMISSIONS: Submission[] = [
  {
    id: "abc-123",
    created_at: "2026-11-07T00:00:00.000Z",
    media_id: "UG0xrOiut5M",
    user_id: null,
    round_id: "abc-123",
    comment: "I love The Noble Demon's work!",
    platform: "youtube"
  },
  {
    id: "def-456",
    created_at: "2026-11-08T00:00:00.000Z",
    media_id: "15GQfHAsjet6qG0uzAI4WQ",
    user_id: null,
    round_id: "abc-123",
    platform: "spotify",
  },
  {
    id: "ghi-789",
    created_at: "2026-11-09T00:00:00.000Z",
    media_id: "",
    user_id: null,
    round_id: "abc-123",
    platform: "youtube",
  }
];