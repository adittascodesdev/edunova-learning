
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export async function testSupabaseConnection() {
  try {
    const response = await fetch(
      `${SUPABASE_URL}/auth/v1/settings`,
      {
        method: "GET",
        headers: {
          apikey: SUPABASE_KEY,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    console.log("EduNova: Supabase Connected Successfully!");

    return true;
  } catch (error) {
    console.error("EduNova: Supabase Connection Failed!", error);
    return false;
  }
}
