import { useState } from "react";
import OTPInput from "../components/OTPInput";
import { useVerifyOtp } from "../hooks/useVerifyOtp";

export default function OtpScreen({ onSuccess }) {
  const [code, setCode] = useState("".padStart(6, ""));
  const verifyOtp = useVerifyOtp(onSuccess);

  function handleSubmit(e) {
    e.preventDefault();
    verifyOtp.mutate(code.replace(/\s/g, ""));
  }

  return (
    <div style={{ maxWidth: 300, margin: "auto", marginTop: 80 }}>
      <h2>Введите код подтверждения</h2>
      <p>Мы отправили 6-значный код на ваш email</p>

      <form onSubmit={handleSubmit} style={{ marginTop: 20 }}>
        <OTPInput value={code} onChange={setCode} />

        <button
          type="submit"
          disabled={verifyOtp.isPending}
          style={{ marginTop: 20, width: "100%", padding: "10px" }}
        >
          {verifyOtp.isPending ? "Проверяем..." : "Подтвердить"}
        </button>

        {verifyOtp.isError && (
          <p style={{ color: "red" }}>{verifyOtp.error.message}</p>
        )}
      </form>
    </div>
  );
}