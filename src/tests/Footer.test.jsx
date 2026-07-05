import { render, screen } from "@testing-library/react";
import Footer from "../components/layout/Footer";

describe("Footer", () => {
  test("renders footer", () => {
    render(<Footer />);

    expect(
      screen.getByText(/enterprise governance/i)
    ).toBeInTheDocument();
  });
});