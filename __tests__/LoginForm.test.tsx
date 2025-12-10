import LoginForm from "../components/compound/LoginForm";
import { render, screen, fireEvent } from "@testing-library/react";

describe("LoginForm Component", () => {
  const mockSetData = jest.fn();
  const mockHandleSubmit = jest.fn((e) => e.preventDefault());

  const defaultProps = {
    data: { email: "", password: "" },
    setData: mockSetData,
    handleSubmit: mockHandleSubmit,
    loading: false,
    error: null,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders email and password fields", () => {
    render(<LoginForm {...defaultProps} />);

    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  });

  test("calls setData when typing email", () => {
    render(<LoginForm {...defaultProps} />);

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "test@example.com" },
    });

    expect(mockSetData).toHaveBeenCalled();
  });

  test("calls setData when typing password", () => {
    render(<LoginForm {...defaultProps} />);

    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: "12345" },
    });

    expect(mockSetData).toHaveBeenCalled();
  });

  test("toggles password visibility", () => {
    render(<LoginForm {...defaultProps} />);

    const toggleButton = screen.getByText(/show password/i);

    expect(screen.getByLabelText(/password/i)).toHaveAttribute(
      "type",
      "password"
    );

    fireEvent.click(toggleButton);
    expect(screen.getByLabelText(/password/i)).toHaveAttribute("type", "text");

    fireEvent.click(screen.getByText(/hide password/i));
    expect(screen.getByLabelText(/password/i)).toHaveAttribute(
      "type",
      "password"
    );
  });

  test("shows error message when error prop is provided", () => {
    render(<LoginForm {...defaultProps} error="Invalid credentials" />);

    expect(screen.getByText("Invalid credentials")).toBeInTheDocument();
  });

  test("disables login button while loading", () => {
    render(<LoginForm {...defaultProps} loading={true} />);

    const loginButton = screen.getByRole("button", { name: /submitting/i });
    expect(loginButton).toBeDisabled();
  });
});
