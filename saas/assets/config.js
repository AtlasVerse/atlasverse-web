/* Only this file needs editing. Never put secret keys here. */
window.AV_CONFIG = {
  salesEnabled: false,      // true only when DOSHPAY works and Paddle has approved the domain
  paddleToken: "",          // client-side token: test_... (sandbox) or live_...
  prices: {                 // pri_...
    starter: { m: "", y: "" },
    pro:     { m: "", y: "" },
    team:    { m: "", y: "" }
  },
  waitlistUrl: "https://wnlskzjsyaxmgiakvwop.supabase.co/functions/v1/doshpay-waitlist",          // https://PROJECT.supabase.co/functions/v1/waitlist
  supabaseUrl: "https://wnlskzjsyaxmgiakvwop.supabase.co",          // https://PROJECT.supabase.co  (empty = app runs in local demo mode)
  supabaseKey: "sb_publishable_tc_F3JEaRh2fmW4Ybj879g_Xet1thxA"           // publishable (anon) key, safe to be public
};
