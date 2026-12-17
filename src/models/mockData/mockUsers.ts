import type { User } from "../types/tables.ts";

export const MOCK_USERS: User[] = [
  {
    id: "abc-123",
    created_at: Date.now().toString(),
    name: "Jess I Guess",
    avatar:
      "https://pmjqhfiosfpdqatjlipa.supabase.co/storage/v1/object/public/userdata/Jess_1.png",
  },
  {
    id: "def-456",
    created_at: Date.now().toString(),
    name: "Dinky",
    avatar:
      "https://pmjqhfiosfpdqatjlipa.supabase.co/storage/v1/object/public/userdata/K64_Waddle_Dee_Artwork_1.jpg",
  },
  {
    id: "ghi-789",
    created_at: Date.now().toString(),
    name: "SnowMan",
    avatar:
      "https://pmjqhfiosfpdqatjlipa.supabase.co/storage/v1/object/public/userdata/KRtDLD_Ice_Ability_Star_artwork.png",
  },
  {
    id: "jkl-012",
    created_at: Date.now().toString(),
    name: "TEC-XX",
    avatar:
      "https://pmjqhfiosfpdqatjlipa.supabase.co/storage/v1/object/public/userdata/NotTecc.jpg",
  },
];
