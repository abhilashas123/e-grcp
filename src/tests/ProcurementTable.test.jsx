import { render, screen } from "@testing-library/react";
import ProcurementTable from "../components/procurement/ProcurementTable";

describe("ProcurementTable", () => {
  test("renders procurement table", () => {
    render(<ProcurementTable />);

    expect(
      screen.getByText(/request id/i)
    ).toBeInTheDocument();
  });

  test("renders search field", () => {
    render(<ProcurementTable />);

    expect(
      screen.getByLabelText(/search/i)
    ).toBeInTheDocument();
  });

  test("renders export buttons", () => {
    render(<ProcurementTable />);

    expect(
      screen.getByRole("button", {
        name: /export csv/i,
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: /export excel/i,
      })
    ).toBeInTheDocument();
  });
});