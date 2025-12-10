export function validateLogin(email: string, password: string) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const passwordRegex = /^.{8,}$/;

  if (!emailRegex.test(email)) {
    return "Invalid email format. Email must contain '@'.";
  }

  if (!passwordRegex.test(password)) {
    return "Password must be at least 8 characters long.";
  }

  return null;
}
