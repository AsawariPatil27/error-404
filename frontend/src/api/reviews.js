import { supabase } from "./supabaseClient";

/**
 * Poll Supabase reviews table for a specific paper_id.
 * Returns { data, error } from supabase client.
 */
export const getReviewStatus = async (paperId) => {
  return await supabase
    .from("reviews")
    .select("*")
    .eq("paper_id", paperId)
    .single();
};
