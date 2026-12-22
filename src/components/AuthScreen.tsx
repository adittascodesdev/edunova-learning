
import { useState, type FormEvent } from "react";
import {
  GraduationCap,
  Mail,
  LockKeyhole,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  ArrowLeft,
} from "lucide-react";

import {
  signUp,
  signIn,
  verifyEmailOTP,
  resendVerification,
  forgotPassword,
} from "../lib/auth";

type AuthMode = "login" | "register" | "verify" | "forgot";

export default function AuthScreen() {
  const [mode, setMode] = useState<AuthMode>("login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function clearMessages() {
    setMessage("");
    setError("");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    clearMessages();
    setBusy(true);

    try {
      if (mode === "register") {
        if (password.length < 8) {
          throw new Error(
            "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।"
          );
        }

        if (password !== confirmPassword) {
          throw new Error("দুটি পাসওয়ার্ড মিলছে না।");
        }

        const data = await signUp(name, email, password);

        if (data.user && !data.session) {
          setMode("verify");
          setMessage(
            "তোমার ইমেইলে ৬ সংখ্যার verification code পাঠানো হয়েছে।"
          );
        } else {
          setMessage(
            "Registration সম্পন্ন হয়েছে।"
          );
        }
      }

      else if (mode === "login") {
        await signIn(email, password);
      }

      else if (mode === "verify") {
        if (!/^\d{6}$/.test(otp)) {
          throw new Error(
            "সঠিক ৬ সংখ্যার OTP কোড লিখো।"
          );
        }

        await verifyEmailOTP(email, otp);
      }

      else if (mode === "forgot") {
        await forgotPassword(email);

        setMessage(
          "Password reset link তোমার ইমেইলে পাঠানো হয়েছে।"
        );
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "কোনো সমস্যা হয়েছে। আবার চেষ্টা করো।"
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleResend() {
    clearMessages();
    setBusy(true);

    try {
      await resendVerification(email);

      setMessage("নতুন OTP পাঠানো হয়েছে।");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "OTP পাঠানো যায়নি।"
      );
    } finally {
      setBusy(false);
    }
  }

  function changeMode(next: AuthMode) {
    clearMessages();
    setMode(next);
  }

  return (
    <div className="auth-screen">
      <div className="auth-card">

        <div className="auth-brand">
          <div className="auth-logo">
            <GraduationCap size={30} />
          </div>

          <h1>EduNova</h1>

          <p>
            Learn Today. Lead Tomorrow.
          </p>
        </div>

        <div className="auth-heading">
          {mode === "login" && (
            <>
              <h2>স্বাগতম!</h2>
              <p>তোমার অ্যাকাউন্টে লগইন করো।</p>
            </>
          )}

          {mode === "register" && (
            <>
              <h2>নতুন অ্যাকাউন্ট তৈরি করো</h2>
              <p>EduNova-তে তোমার শেখার যাত্রা শুরু করো।</p>
            </>
          )}

          {mode === "verify" && (
            <>
              <h2>Email Verification</h2>
              <p>ইমেইলে পাঠানো ৬ সংখ্যার কোডটি লিখো।</p>
            </>
          )}

          {mode === "forgot" && (
            <>
              <h2>পাসওয়ার্ড ভুলে গেছ?</h2>
              <p>পাসওয়ার্ড রিসেট করার লিংক পাঠানো হবে।</p>
            </>
          )}
        </div>

        <form onSubmit={handleSubmit}>

          {mode === "register" && (
            <div className="auth-field">
              <label>সম্পূর্ণ নাম</label>

              <div className="auth-input-wrap">
                <User size={19} />

                <input
                  type="text"
                  placeholder="তোমার নাম"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  autoComplete="name"
                />
              </div>
            </div>
          )}

          {mode !== "verify" && (
            <div className="auth-field">
              <label>ইমেইল ঠিকানা</label>

              <div className="auth-input-wrap">
                <Mail size={19} />

                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={mode === "forgot" ? false : false}
                  autoComplete="email"
                />
              </div>
            </div>
          )}

          {(mode === "login" || mode === "register") && (
            <div className="auth-field">
              <label>পাসওয়ার্ড</label>

              <div className="auth-input-wrap">
                <LockKeyhole size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="পাসওয়ার্ড লিখো"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete={
                    mode === "login"
                      ? "current-password"
                      : "new-password"
                  }
                />

                <button
                  type="button"
                  className="auth-eye"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />
                  }
                </button>
              </div>
            </div>
          )}

          {mode === "register" && (
            <div className="auth-field">
              <label>পাসওয়ার্ড নিশ্চিত করো</label>

              <div className="auth-input-wrap">
                <LockKeyhole size={19} />

                <input
                  type="password"
                  placeholder="আবার পাসওয়ার্ড লিখো"
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
                  required
                  autoComplete="new-password"
                />
              </div>
            </div>
          )}

          {mode === "verify" && (
            <div className="auth-field">
              <label>৬ সংখ্যার OTP কোড</label>

              <div className="auth-input-wrap">
                <ShieldCheck size={19} />

                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="000000"
                  value={otp}
                  onChange={(e) =>
                    setOtp(
                      e.target.value.replace(/\D/g, "").slice(0, 6)
                    )
                  }
                  required
                />
              </div>

              <button
                type="button"
                className="auth-text-button"
                onClick={handleResend}
                disabled={busy}
              >
                <RefreshCw size={15} />
                OTP আবার পাঠাও
              </button>
            </div>
          )}

          {mode === "login" && (
            <div className="auth-forgot">
              <button
                type="button"
                onClick={() => changeMode("forgot")}
              >
                পাসওয়ার্ড ভুলে গেছ?
              </button>
            </div>
          )}

          {error && (
            <div className="auth-error">
              {error}
            </div>
          )}

          {message && (
            <div className="auth-success">
              {message}
            </div>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={busy}
          >
            {busy
              ? "অপেক্ষা করো..."
              : mode === "login"
                ? "লগইন করো"
                : mode === "register"
                  ? "অ্যাকাউন্ট তৈরি করো"
                  : mode === "verify"
                    ? "ইমেইল যাচাই করো"
                    : "রিসেট লিংক পাঠাও"
            }

            {!busy && <ArrowRight size={19} />}
          </button>

        </form>

        {mode === "login" && (
          <div className="auth-switch">
            নতুন শিক্ষার্থী?

            <button onClick={() => changeMode("register")}>
              অ্যাকাউন্ট তৈরি করো
            </button>
          </div>
        )}

        {mode === "register" && (
          <div className="auth-switch">
            আগে থেকেই অ্যাকাউন্ট আছে?

            <button onClick={() => changeMode("login")}>
              লগইন করো
            </button>
          </div>
        )}

        {(mode === "verify" || mode === "forgot") && (
          <button
            className="auth-back"
            onClick={() => changeMode("login")}
          >
            <ArrowLeft size={17} />
            লগইনে ফিরে যাও
          </button>
        )}

        <div className="auth-footer">
          <ShieldCheck size={15} />
          Secure Learning Environment
        </div>

      </div>
    </div>
  );
}
