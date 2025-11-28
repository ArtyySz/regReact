import { useState } from "react";
import { useLogin } from "../hooks/useLogin";
import "../styles.css";

export default function LoginScreen({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = useLogin(() => onLoginSuccess());

  function handleSubmit(e) {
    e.preventDefault();
    login.mutate({ email, password });
  }

  return (
    <div className="auth-container">
      <h2 className="auth-title">Вход</h2>

      <form onSubmit={handleSubmit}>
        <input
          className="auth-input"
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="auth-input"
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="auth-btn" disabled={login.isPending}>
          {login.isPending ? "Входим..." : "Войти"}
        </button>

        {login.isError && (
          <p className="auth-error">{login.error.message}</p>
        )}
      </form>
    </div>
  );
}