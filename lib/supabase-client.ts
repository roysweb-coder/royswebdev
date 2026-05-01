import { createClient } from "@supabase/supabase-js"

const supabaseUrl = "https://bapadyweaqphfmhcuchm.supabase.co"
const supabaseKey = "sb_publishable_L0q0g82vCLbVUATkaRhS0Q_QdTgksVN"

export const supabase = createClient(supabaseUrl, supabaseKey)
