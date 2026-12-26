import { createClient } from
'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL =
  'https://qevzgpfvlsadwwynsccy.supabase.co';

const SUPABASE_KEY =
  'sb_publishable_pF9-Kcsb7UveKtOifJYy1sw_S0Hqs5eq';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
