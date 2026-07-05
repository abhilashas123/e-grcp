import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import Header from "../components/layout/Header";
import settingsReducer from "../features/settings/settingsSlice";

const store = configureStore({
  reducer: {
    settings: settingsReducer,
  },
});

describe("Header", () => {
  test("renders header", () => {
    render(
      <Provider store={store}>
        <Header />
      </Provider>
    );

    expect(
      screen.getByPlaceholderText(/search procurement/i)
    ).toBeInTheDocument();
  });
});