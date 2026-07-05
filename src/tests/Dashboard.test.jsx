import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { MemoryRouter } from "react-router-dom";

import Dashboard from "../pages/Dashboard/Dashboard";

import dashboardReducer from "../features/dashboard/dashboardSlice";
import settingsReducer from "../features/settings/settingsSlice";

const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
    settings: settingsReducer,
  },
});

describe("Dashboard Page", () => {
  test("renders dashboard page", () => {
    render(
      <MemoryRouter>
        <Provider store={store}>
          <Dashboard />
        </Provider>
      </MemoryRouter>
    );

    expect(
      screen.getByText(/dashboard/i)
    ).toBeInTheDocument();
  });
});