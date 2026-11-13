import { supabase } from "../supabase";

import type { User } from "../../types/User"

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

export const upsertProfile = async (
  profile: Pick<User, "id" | "email" | "firstname" | "lastname">
    & Partial<Pick<User, "countryCallingCode" | "phoneNumber">>,
): Promise<User | null> => {
  const { data, error } = await supabase
    .from("users")
    .upsert(profile)
    .select()
    .single();

  if (error) {
    console.error(error);
    return null;
  }

  return data as User
};

export const updateProfile = async (
  id: string,
  patch: Partial<Pick<User, "firstname" | "lastname" | "countryCallingCode" | "phoneNumber">>,
): Promise<User | null> => {
  const { data, error } = await supabase
    .from("users")
    .update(patch)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("updateProfile()", error.code, error.message, error.details, error.hint);
    return null;
  }

  return data as User
};
