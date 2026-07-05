import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";

import VendorTable from "../components/vendors/VendorTable";
import vendorReducer from "../features/vendors/vendorSlice";

const store = configureStore({
  reducer: {
    vendors: vendorReducer,
  },
});

describe("VendorTable", () => {
  test("renders vendor table", () => {
    render(
      <Provider store={store}>
        <VendorTable />
      </Provider>
    );

    expect(screen.getByRole("table")).toBeInTheDocument();
  });
});