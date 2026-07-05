import { render, screen } from "@testing-library/react";
import AuditStatusChip from "../components/audit/AuditStatusChip";

describe("AuditStatusChip", () => {
  test("renders Completed", () => {
    render(<AuditStatusChip status="Completed" />);
    expect(screen.getByText("Completed")).toBeInTheDocument();
  });

  test("renders Ongoing", () => {
    render(<AuditStatusChip status="Ongoing" />);
    expect(screen.getByText("Ongoing")).toBeInTheDocument();
  });

  test("renders Pending", () => {
    render(<AuditStatusChip status="Pending" />);
    expect(screen.getByText("Pending")).toBeInTheDocument();
  });
});