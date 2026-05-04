import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://tjevuauuvogtjzvkxjfj.supabase.co';
const supabaseAnonKey = 'sb_publishable_TgV0dtpvVTFse4_R8r2Bbg_QPriqvE8';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default supabase;