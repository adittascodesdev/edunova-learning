
import { supabase } from "./supabase";

// 1. Student Registration
export async function signUp(
  fullName: string,
  email: string,
  password: string
) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        role: "student",
      },
    },
  });

  if (error) throw error;

  return data;
}

// 2. Verify Email OTP
export async function verifyEmailOTP(
  email: string,
  token: string
) {
  const { data, error } = await supabase.auth.verifyOtp({
    email,
    token,
    type: "signup",
  });

  if (error) throw error;

  return data;
}

// 3. Resend Verification Email
export async function resendVerification(email: string) {
  const { data, error } = await supabase.auth.resend({
    type: "signup",
    email,
  });

  if (error) throw error;

  return data;
}

// 4. Login
export async function signIn(
  email: string,
  password: string
) {
  const { data, error } =
    await supabase.auth.signInWithPassword({
      email,
      password,
    });

  if (error) throw error;

  return data;
}

// 5. Logout
export async function signOut() {
  const { error } = await supabase.auth.signOut();

  if (error) throw error;
}

// 6. Get Current Session
export async function getCurrentSession() {
  const { data, error } =
    await supabase.auth.getSession();

  if (error) throw error;

  return data.session;
}

// 7. Forgot Password
export async function forgotPassword(email: string) {
  const { data, error } =
    await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin,
    });

  if (error) throw error;

  return data;
}
