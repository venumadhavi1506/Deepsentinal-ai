use client;

import { useState } from "react";

export type LoginFormProps = {
  role: "User" | "Admin";
  onSubmit: (email: string, password: string) => void;
  submitLabel?: string;
};

export default function LoginForm({ role, onSubmit, submitLabel }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const accent = role === "User" ? "var(--accent-user)" : "var(--accent-admin)";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(email, password);
  };

  return (
    <div className="login-container" style={{ "--accent": accent } as React.CSSProperties}>
      <h2 className="text-center text-2xl font-bold mb-4">{role} Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          className="input-field"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          className="input-field"
        />
        <button type="submit" className="submit-btn">
          {submitLabel ?? "Sign In"}
        </button>
      </form>
    </div>
  );
}
