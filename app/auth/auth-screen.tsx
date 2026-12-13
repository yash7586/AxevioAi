"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type AuthMode = "sign-up" | "sign-in" | "forgot-password";

const copy: Record<AuthMode, { title: string; description: string; submit: string }> = {
  "sign-up": {
    title: "Get started",
    description: "Create an account to keep your workflows moving.",
    submit: "Create account",
  },
  "sign-in": {
    title: "Welcome back",
    description: "Sign in to continue to your Axevio workspace.",
    submit: "Sign in",
  },
  "forgot-password": {
    title: "Reset your password",
    description: "Enter your email and we’ll help you get back in.",
    submit: "Send reset link",
  },
};

function AuthMascot({ mode }: { mode: AuthMode }) {
  const signUp = mode === "sign-up";
  const label = signUp ? "Welcome to Axevio AI" : "Welcome back";

  return (
    <div className="auth-mascot" role="img" aria-label={`${label}: a person holding a welcome board`}>
      <svg viewBox="0 0 360 360" aria-hidden="true">
        <path className="auth-mascot-blob" d="M177 18c49-17 113-6 142 35 33 46 37 104 12 150-27 49-29 98-87 130-48 27-115 13-153-21-40-36-70-82-64-137C34 119 57 74 94 45c22-17 49-17 83-27Z" />
        <path className="auth-mascot-shirt" d="M105 347c4-72 18-111 55-128l20 26 20-26c38 17 52 56 55 128H105Z" />
        <path className="auth-mascot-neck" d="M159 155h42v47c-12 14-29 14-42 0v-47Z" />
        <path className="auth-mascot-face" d="M135 91c0-30 18-49 45-49s45 19 45 49v37c0 31-20 52-45 52s-45-21-45-52V91Z" />
        <path className="auth-mascot-ear" d="M137 99c-24-9-31 25-8 35m94-35c24-9 31 25 8 35" />
        <path className="auth-mascot-hair" d="M132 101c-7-45 14-68 48-68 36 0 52 28 46 69-10-5-17-15-19-26-15 13-40 20-75 17v8Z" />
        <path className="auth-mascot-brow" d="M151 104c6-5 12-5 18-1m22 0c6-4 12-4 18 1" />
        <path className="auth-mascot-eye" d="M158 113v5m44-5v5" />
        <path className="auth-mascot-smile" d="M166 133c8 8 20 8 28 0" />
        <path className="auth-mascot-arm" d="M125 221c-24-7-43 1-64 20m174-20c24-7 43 1 64 20" />
        <path className="auth-mascot-arm-skin" d="M125 221c-24-7-43 1-64 20m174-20c24-7 43 1 64 20" />
        <rect className="auth-mascot-board" x="43" y="188" width="274" height="111" rx="12" />
        <circle className="auth-mascot-hand" cx="52" cy="243" r="14" />
        <circle className="auth-mascot-hand" cx="308" cy="243" r="14" />
        {signUp ? (
          <g className="auth-mascot-board-copy">
            <text x="210" y="232">WELCOME TO</text>
            <text x="210" y="262">AXEVIO AI</text>
          </g>
        ) : (
          <g className="auth-mascot-board-copy">
            <text x="210" y="249">WELCOME BACK</text>
          </g>
        )}
      </svg>
    </div>
  );
}

export function AuthScreen({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const [notice, setNotice] = useState("");
  const current = copy[mode];
  const isSignUp = mode === "sign-up";
  const isForgotPassword = mode === "forgot-password";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mode === "sign-in") {
      router.push("/dashboard/home");
      return;
    }
    setNotice(
      isForgotPassword
        ? "Password reset is a preview only. No email was sent."
        : isSignUp
          ? "Account creation is a preview only. No details were saved."
          : "Sign-in is a preview only. No details were sent or saved.",
    );
  }

  return (
    <main className="auth-page">
      <AuthMascot mode={mode} />

      <Link className="auth-brand" href="/" aria-label="Axevio AI home">
        <img src="/axevio-mark.png" alt="" />
        <span>Axevio AI</span>
      </Link>

      <section className="auth-card" aria-labelledby="auth-title">
        <span className="auth-eyebrow">YOUR WORKFLOW STARTS HERE</span>
        <h1 id="auth-title">{current.title}</h1>
        <p className="auth-description">{current.description}</p>

        {!isForgotPassword && (
          <>
            <button className="auth-google-button" type="button" onClick={() => setNotice("Google sign-in is a preview only and isn’t connected yet.")}>
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z" />
                <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z" />
                <path fill="#FBBC05" d="M12.6 27.7a12 12 0 0 1 0-7.4V15H5.8a20 20 0 0 0 0 18l6.8-5.3Z" />
                <path fill="#EA4335" d="M24 11.9c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6 29.5 4 24 4A20 20 0 0 0 5.8 15l6.8 5.3c1.6-4.8 6.1-8.4 11.4-8.4Z" />
              </svg>
              Continue with Google
            </button>
            <div className="auth-divider"><span>or use your email</span></div>
          </>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          {isSignUp && (
            <label className="auth-field">
              <span>Your name</span>
              <input autoComplete="name" name="name" placeholder="Enter your name" required />
            </label>
          )}

          <label className="auth-field">
            <span>Email address</span>
            <input autoComplete="email" defaultValue={mode === "sign-in" ? "demo@axevio.ai" : undefined} name="email" placeholder="Enter your email" required type="email" />
          </label>

          {!isForgotPassword && (
            <label className="auth-field">
              <span>Password</span>
              <input autoComplete={isSignUp ? "new-password" : "current-password"} defaultValue={mode === "sign-in" ? "demo1234" : undefined} minLength={8} name="password" placeholder="Enter your password" required type="password" />
            </label>
          )}

          {mode === "sign-in" && <p className="auth-demo-credentials">Demo account prefilled · any values are accepted</p>}

          {mode === "sign-in" && (
            <Link className="auth-forgot-link" href="/forgot-password">Forgot password?</Link>
          )}

          <button className="auth-submit-button" type="submit">{current.submit}<span aria-hidden="true">↗</span></button>
          {notice && <p className="auth-notice" role="status">{notice}</p>}
        </form>

        <p className="auth-mode-switch">
          {isForgotPassword ? (
            <>Remember your password? <Link href="/sign-in">Sign in</Link></>
          ) : isSignUp ? (
            <>Already have an account? <Link href="/sign-in">Sign in</Link></>
          ) : (
            <>New to Axevio? <Link href="/sign-up">Create an account</Link></>
          )}
        </p>

        <p className="auth-demo-note">Preview only. Authentication is not connected, and form details are not stored.</p>
      </section>
    </main>
  );
}
