import { render, screen, fireEvent } from "@testing-library/react";
import Button from '../components/root/Button';

describe("Button component", () => {
  test("renders children correctly", () => {
    render(<Button>Login</Button>);
    expect(screen.getByText("Login")).toBeInTheDocument();
  });

  test("passes HTML button props", () => {
    render(<Button disabled>Disabled</Button>);
    const btn = screen.getByText("Disabled");
    expect(btn).toBeDisabled();
  });

  test("calls onClick handler", () => {
    const mockFn = jest.fn();
    render(<Button onClick={mockFn}>Press</Button>);

    fireEvent.click(screen.getByText("Press"));

    expect(mockFn).toHaveBeenCalledTimes(1);
  });
});
