import { supabase } from "../supabase";

import type { User } from "../../src/types/User"

export const fetchProfile = async (id: string): Promise<User | null> => {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    return null;
  }

  return data as User
};
