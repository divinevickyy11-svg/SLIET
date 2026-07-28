export async function login(email: string, password: string) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (
        email === "admin@sliet.com" &&
        password === "admin123"
      ) {
        resolve({
          success: true,
          token: "dummy-jwt-token",
          user: {
            name: "Administrator",
            role: "Admin",
          },
        });
      } else {
        reject({
          success: false,
          message: "Invalid Email or Password",
        });
      }
    }, 1000);
  });
}