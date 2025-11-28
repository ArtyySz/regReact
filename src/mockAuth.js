function delay(ms) {
    return new Promise((res) => setTimeout(res, ms));
  }
  
  export async function mockLogin({ email, password }) {
    if (email === "slow@domain.com") {
      await delay(3000);
    } else {
      await delay(600);
    }
  
    if (email === "network@domain.com") {
      const err = new Error("Network error");
      err.type = "network";
      throw err;
    }
  
    if (email === "invalid@domain.com") {
      const err = new Error("Validation failed");
      err.type = "validation";
      err.fields = {
        email: "Email не зарегистрирован",
        password: "Минимальная длина пароля — 8 символов",
      };
      throw err;
    }
  
    if (email === "unauth@domain.com") {
      const err = new Error("Unauthorized");
      err.type = "unauthorized";
      throw err;
    }
  
    if (email === "server@domain.com") {
      const err = new Error("Internal server error");
      err.type = "server";
      throw err;
    }
  
    if (password !== "password123") {
      const err = new Error("Unauthorized");
      err.type = "unauthorized";
      throw err;
    }
  
    return {
      token: "mock-jwt-token-12345",
      user: { id: "u1", email },
    };
  }