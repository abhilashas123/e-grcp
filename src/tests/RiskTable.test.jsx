import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";

import RiskTable from "../components/risk/RiskTable";
import riskReducer from "../features/risk/riskSlice";

const store = configureStore({
  reducer: {
    risk: riskReducer,
  },
});

describe("RiskTable", () => {
  test("renders risk table", () => {
    render(
      <Provider store={store}>
        <RiskTable />
      </Provider>
    );

    expect(screen.getByRole("table")).toBeInTheDocument();
  });
});