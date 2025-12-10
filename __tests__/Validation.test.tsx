
import { validateLogin } from "../utils/validation";

describe("validateLogin", () => {
  test("returns null for valid email and password", () => {
    const result = validateLogin("test@example.com", "password123");
    expect(result).toBeNull();
  });

  test("returns error for invalid email", () => {
    const result = validateLogin("invalid-email", "password123");
    expect(result).toBe("Invalid email format. Email must contain '@'.");
  });

  test("returns error for short password", () => {
    const result = validateLogin("test@example.com", "short");
    expect(result).toBe("Password must be at least 8 characters long.");
  });

  test("returns email error first if both email and password are invalid", () => {
    const result = validateLogin("invalid-email", "short");
    expect(result).toBe("Invalid email format. Email must contain '@'.");
  });
});
