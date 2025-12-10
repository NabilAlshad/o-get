/* eslint-disable @typescript-eslint/no-explicit-any */

import React from "react";
import { render, screen } from "@testing-library/react";
import DashboardNavbar from "../components/compound/DashboardNavbar";

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ src, alt, ...props }: any) => (
    <img src={src} alt={alt} {...props} />
  ),
}));

describe("DashboardNavbar", () => {
  const mockData = {
    id: 1,
    first_name: "John",
    last_name: "Doe",
    avatar: "/avatar.png",
    email: "john@example.com",
  };

  beforeEach(() => {
    global.fetch = jest.fn(() =>
      Promise.resolve({ ok: true, json: () => Promise.resolve({}) })
    ) as jest.Mock;
    delete (window as any).location;
    (window as any).location = { assign: jest.fn() };
  });

  test("renders user info correctly", () => {
    render(<DashboardNavbar data={mockData} />);
    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("john@example.com")).toBeInTheDocument();
    const avatar = screen.getByAltText("avatar") as HTMLImageElement;
    expect(avatar.src).toContain("/avatar.png");
  });
});
