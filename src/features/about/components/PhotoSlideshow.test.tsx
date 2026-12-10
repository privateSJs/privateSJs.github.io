import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";

import i18n from "../../../app/i18n.ts";
import { PhotoSlideshow } from "./PhotoSlideshow.tsx";

const PHOTOS = [
  { src: "/a.jpg", captionKey: "milo" as const },
  { src: "/b.jpg", captionKey: "graduation" as const },
];

describe("PhotoSlideshow", () => {
  beforeEach(async () => {
    await i18n.changeLanguage("en");
  });

  it("shows the first photo and moves to the next one on click", async () => {
    render(<PhotoSlideshow photos={PHOTOS} />);
    expect(screen.getByRole("img", { name: "Me and Milo" })).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Next photo" }));

    expect(await screen.findByRole("img", { name: "Graduation day" })).toBeInTheDocument();
  });

  it("goes back to the last photo from the first one", async () => {
    render(<PhotoSlideshow photos={PHOTOS} />);

    await userEvent.click(screen.getByRole("button", { name: "Previous photo" }));

    expect(await screen.findByRole("img", { name: "Graduation day" })).toBeInTheDocument();
  });
});
