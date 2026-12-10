import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import i18n from "../../../app/i18n.ts";
import { ContactForm } from "./ContactForm.tsx";

describe("ContactForm", () => {
  beforeEach(async () => {
    await i18n.changeLanguage("en");
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("asks for a valid email and sends nothing when the address is wrong", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactForm />);

    await userEvent.type(screen.getByLabelText("Your email"), "not-an-email");
    await userEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(screen.getByRole("alert")).toHaveTextContent("That email doesn't look right");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("shows a thank-you message after Web3Forms accepts the request", async () => {
    vi.stubEnv("VITE_WEB3FORMS_KEY", "test-key");
    const fetchMock = vi
      .fn()
      .mockResolvedValue(new Response(JSON.stringify({ success: true }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactForm />);

    await userEvent.type(screen.getByLabelText("Your email"), "recruiter@company.com");
    await userEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(await screen.findByRole("status")).toHaveTextContent("Thanks!");
    expect(fetchMock).toHaveBeenCalledOnce();
  });
});
