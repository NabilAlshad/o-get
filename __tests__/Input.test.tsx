
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Input from "../components/root/Input";


describe("Input component", () => {
  test("renders wtesth placeholder", () => {
    render(<Input placeholder="Enter text" />);
    const inputElement = screen.getByPlaceholderText("Enter text");
    expect(inputElement).toBeInTheDocument();
  });

  test("accepts type prop", () => {
    render(<Input type="password" placeholder="Password" />);
    const inputElement = screen.getByPlaceholderText("Password") as HTMLInputElement;
    expect(inputElement.type).toBe("password");
  });

  test("updates value on change", () => {
    render(<Input placeholder="Type here" />);
    const inputElement = screen.getByPlaceholderText("Type here") as HTMLInputElement;

    fireEvent.change(inputElement, { target: { value: "Hello" } });
    expect(inputElement.value).toBe("Hello");
  });

  test("accepts other HTML input props", () => {
    render(<Input placeholder="Test" disabled />);
    const inputElement = screen.getByPlaceholderText("Test") as HTMLInputElement;
    expect(inputElement.disabled).toBe(true);
  });
});
