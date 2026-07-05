import { render, screen } from "@testing-library/react";
import AuditTable from "../components/audit/AuditTable";

describe("AuditTable", () => {
  test("renders audit table", () => {
    render(<AuditTable />);

    expect(screen.getByRole("table")).toBeInTheDocument();
  });

  test("renders Audit ID column", () => {
    render(<AuditTable />);

    expect(
      screen.getByText(/audit id/i)
    ).toBeInTheDocument();
  });

  test("renders Status column", () => {
    render(<AuditTable />);

    expect(
      screen.getByText(/status/i)
    ).toBeInTheDocument();
  });

  test("renders search field", () => {
    render(<AuditTable />);

    expect(
      screen.getByLabelText(/search/i)
    ).toBeInTheDocument();
  });
});