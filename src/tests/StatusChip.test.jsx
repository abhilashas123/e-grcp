import { render, screen } from "@testing-library/react";
import StatusChip from "../components/procurement/StatusChip";

describe("StatusChip", () => {
  test("renders Approved status", () => {
    render(<StatusChip status="Approved" />);

    expect(
      screen.getByText("Approved")
    ).toBeInTheDocument();
  });

  test("renders Pending status", () => {
    render(<StatusChip status="Pending" />);

    expect(
      screen.getByText("Pending")
    ).toBeInTheDocument();
  });

  test("renders Rejected status", () => {
    render(<StatusChip status="Rejected" />);

    expect(
      screen.getByText("Rejected")
    ).toBeInTheDocument();
  });

  test("renders unknown status", () => {
    render(<StatusChip status="Unknown" />);

    expect(
      screen.getByText("Unknown")
    ).toBeInTheDocument();
  });
});