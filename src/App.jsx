import { useState } from "react";
import LoginScreen from "./screens/LoginScreen";
import OtpScreen from "./screens/OtpScreen";

export default function App() {
  const [stage, setStage] = useState("login");

  return (
    <>
      {stage === "login" && (
        <LoginScreen onLoginSuccess={() => setStage("otp")} />
      )}

      {stage === "otp" && (
        <OtpScreen onSuccess={() => setStage("done")} />
      )}

      {stage === "done" && (
        <h1 style={{ textAlign: "center", marginTop: 100 }}>
          🎉 Вы успешно вошли!
        </h1>
        
      )}
      
      <div className="notes">
        <h3>Верные данные:</h3>
        <ul>
          <li><b>success@domain.com</b> — успешный логин</li>
          <li><b>password123</b> — Пароль</li>
          <li><b>123456</b> — Шестичзначный код</li>
        </ul>
      </div>
    </>
  );
}