export interface DiscordUserData {
  provider?: string;
  global_name?: string;
  custom_claims?: {
    global_name?: string;
  };
  full_name?: string;
  name?: string;
  avatar_url?: string;
  picture?: string;
}
