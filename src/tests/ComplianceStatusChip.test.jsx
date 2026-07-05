import { render, screen } from "@testing-library/react";
import ComplianceStatusChip from "../components/compliance/ComplianceStatusChip";

describe("ComplianceStatusChip", () => {
  test("renders Compliant", () => {
    render(<ComplianceStatusChip status="Compliant" />);
    expect(screen.getByText("Compliant")).toBeInTheDocument();
  });

  test("renders Pending", () => {
    render(<ComplianceStatusChip status="Pending" />);
    expect(screen.getByText("Pending")).toBeInTheDocument();
  });

  test("renders Non-Compliant", () => {
    render(<ComplianceStatusChip status="Non-Compliant" />);
    expect(screen.getByText("Non-Compliant")).toBeInTheDocument();
  });
});