import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://qjfdobhgbliqulnrugxk.supabase.co';

const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_ueOJlcGppVH23xrmIUD_fA_n2JHq9UP';

const supabaseClient = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

window.supabaseClient = supabaseClient;

console.log('ScorpioTech Supabase connected successfully');
