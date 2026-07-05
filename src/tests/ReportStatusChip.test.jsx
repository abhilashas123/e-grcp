import { render, screen } from "@testing-library/react";
import ReportStatusChip from "../components/reports/ReportStatusChip";

describe("ReportStatusChip", () => {
  test("renders Generated", () => {
    render(<ReportStatusChip status="Generated" />);
    expect(screen.getByText("Generated")).toBeInTheDocument();
  });

  test("renders Scheduled", () => {
    render(<ReportStatusChip status="Scheduled" />);
    expect(screen.getByText("Scheduled")).toBeInTheDocument();
  });

  test("renders Pending", () => {
    render(<ReportStatusChip status="Pending" />);
    expect(screen.getByText("Pending")).toBeInTheDocument();
  });
});