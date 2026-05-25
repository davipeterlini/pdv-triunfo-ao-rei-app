import React, { ReactElement } from "react";
import { render, RenderOptions } from "@testing-library/react";
import { afterEach, beforeAll, afterAll } from "vitest";
import { cleanup } from "@testing-library/react";

afterEach(() => {
  cleanup();
});

const customRender = (ui: ReactElement, options?: RenderOptions) => {
  return render(ui, { ...options });
};

export * from "@testing-library/react";
export { customRender as render };

export const mockSignedInUser = {
  id: "1",
  name: "Test User",
  email: "test@example.com",
  avatar: "https://example.com/avatar.jpg",
  accessToken: "mock-token",
  role: "CASHIER" as const,
};