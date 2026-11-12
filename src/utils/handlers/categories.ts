import type { Category } from "../../types"
import { supabase } from "../supabase"

export async function getCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("name", { ascending: true })
    .returns<Category[]>()

  if (error) {
    console.error("Erreur lors de la récupération des thèmes :", error.message)
    throw error
  }

  return data
}
