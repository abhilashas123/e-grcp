import { render, screen } from "@testing-library/react";
import RiskStatusChip from "../components/risk/RiskStatusChip";

describe("RiskStatusChip", () => {
  test("renders High", () => {
    render(<RiskStatusChip status="High" />);
    expect(screen.getByText("High")).toBeInTheDocument();
  });

  test("renders Medium", () => {
    render(<RiskStatusChip status="Medium" />);
    expect(screen.getByText("Medium")).toBeInTheDocument();
  });

  test("renders Low", () => {
    render(<RiskStatusChip status="Low" />);
    expect(screen.getByText("Low")).toBeInTheDocument();
  });
});