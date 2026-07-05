import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";

import ReportsTable from "../components/reports/ReportsTable";
import reportReducer from "../features/reports/reportSlice";

const store = configureStore({
  reducer: {
    reports: reportReducer,
  },
});

describe("ReportsTable", () => {
  test("renders reports table", () => {
    render(
      <Provider store={store}>
        <ReportsTable />
      </Provider>
    );

    expect(screen.getByRole("table")).toBeInTheDocument();
  });
});