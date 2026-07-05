import { render, screen } from "@testing-library/react";
import VendorStatusChip from "../components/vendors/VendorStatusChip";

describe("VendorStatusChip", () => {
  test("renders Active", () => {
    render(<VendorStatusChip status="Active" />);
    expect(screen.getByText("Active")).toBeInTheDocument();
  });

  test("renders Inactive", () => {
    render(<VendorStatusChip status="Inactive" />);
    expect(screen.getByText("Inactive")).toBeInTheDocument();
  });

  test("renders Pending", () => {
    render(<VendorStatusChip status="Pending" />);
    expect(screen.getByText("Pending")).toBeInTheDocument();
  });
});