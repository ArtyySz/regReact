import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { mockLogin } from "../mockAuth";

export default function AuthForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [localErrors, setLocalErrors] = useState({});

  const mutation = useMutation({
    mutationFn: ({ email, password }) => mockLogin({ email, password }),
    onSuccess: (data) => {
      console.log("Login success:", data);
      alert("Успешный вход — токен: " + data.token);
    }
  });

  function validate() {
    const errs = {};
    if (!email) errs.email = "Email обязателен";
    else if (!/^\S+@\S+\.\S+$/.test(email)) errs.email = "Неверный формат email";
    if (!password) errs.password = "Пароль обязателен";
    setLocalErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    setLocalErrors({});
    if (!validate()) return;
    mutation.mutate({ email, password });
  }

  const apiError = mutation.error || null;
  let apiFieldErrors = null;
  let apiGeneralError = null;

  if (apiError) {
    const err = apiError;
    if (err.type === "validation") {
      apiFieldErrors = err.fields || { general: err.message };
    } else if (err.type === "unauthorized") {
      apiGeneralError = "Неверный логин или пароль.";
    } else if (err.type === "server") {
      apiGeneralError = "Ошибка на сервере. Попробуйте позже.";
    } else if (err.type === "network") {
      apiGeneralError = "Сетевая ошибка. Проверьте подключение.";
    } else {
      apiGeneralError = err.message || "Неизвестная ошибка";
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label>
        Email
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={mutation.isLoading}
          aria-invalid={!!(localErrors.email || (apiFieldErrors && apiFieldErrors.email))}
        />
        <div className="error">
          {localErrors.email || (apiFieldErrors && apiFieldErrors.email)}
        </div>
      </label>

      <label>
        Пароль
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={mutation.isLoading}
          aria-invalid={!!(localErrors.password || (apiFieldErrors && apiFieldErrors.password))}
        />
        <div className="error">
          {localErrors.password || (apiFieldErrors && apiFieldErrors.password)}
        </div>
      </label>

      {apiFieldErrors && apiFieldErrors.general && (
        <div className="error general">{apiFieldErrors.general}</div>
      )}

      {apiGeneralError && <div className="error general">{apiGeneralError}</div>}

      <button type="submit" disabled={mutation.isLoading}>
        {mutation.isLoading ? "Вход..." : "Войти"}
      </button>

      <div className="aux">
        {mutation.isError && (
          <>
            <button
              type="button"
              className="link"
              onClick={() => mutation.reset()}
              disabled={mutation.isLoading}
            >
              Сбросить ошибку
            </button>
            <button
              type="button"
              className="link"
              onClick={() => mutation.mutate({ email, password }, { retry: 0 })}
              disabled={mutation.isLoading}
            >
              Попробовать снова (без retry)
            </button>
          </>
        )}

        {mutation.isSuccess && <div className="success">Вход выполнен</div>}
      </div>
    </form>
  );
}
