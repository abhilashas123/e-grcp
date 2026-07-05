import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { MemoryRouter } from "react-router-dom";

import Procurement from "../pages/Procurement/Procurement";

import procurementReducer from "../features/procurement/procurementSlice";

const store = configureStore({
  reducer: {
    procurement: procurementReducer,
  },
});

describe("Procurement Page", () => {
  test("renders procurement workspace", () => {
    render(
      <MemoryRouter>
        <Provider store={store}>
          <Procurement />
        </Provider>
      </MemoryRouter>
    );

    expect(
      screen.getByText(/procurement workspace/i)
    ).toBeInTheDocument();
  });
});