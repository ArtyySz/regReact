export function mockVerifyOtp(code) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (code === "123456") {
          resolve({ status: "success" });
        } else {
          reject({ message: "Неверный код" });
        }
      }, 800);
    });
  }