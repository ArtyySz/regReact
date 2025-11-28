export function mockLogin({ email, password }) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === "success@domain.com" && password === "password123") {
          resolve({ token: "mock-token-123" });
        } else {
          reject({ message: "Неверный логин или пароль" });
        }
      }, 800);
    });
  }