import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProcurementToolbar from "../components/procurement/ProcurementToolbar";

describe("ProcurementToolbar", () => {
  test("renders toolbar", () => {
    render(
      <ProcurementToolbar
        search=""
        onSearch={() => {}}
        filter="All"
        onFilter={() => {}}
        onExportCSV={() => {}}
        onExportExcel={() => {}}
      />
    );

    expect(
      screen.getByLabelText(/search/i)
    ).toBeInTheDocument();
  });

  test("search works", async () => {
    const user = userEvent.setup();
    const onSearch = jest.fn();

    render(
      <ProcurementToolbar
        search=""
        onSearch={onSearch}
        filter="All"
        onFilter={() => {}}
        onExportCSV={() => {}}
        onExportExcel={() => {}}
      />
    );

    await user.type(
      screen.getByLabelText(/search/i),
      "Laptop"
    );

    expect(onSearch).toHaveBeenCalled();
  });
});