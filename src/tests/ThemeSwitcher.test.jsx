import { configureStore } from "@reduxjs/toolkit";
import settingsReducer, {
  toggleTheme,
} from "../features/settings/settingsSlice";

describe("Theme Switcher Reducer", () => {
  let store;

  beforeEach(() => {
    store = configureStore({
      reducer: {
        settings: settingsReducer,
      },
    });
  });

  test("initial theme is light", () => {
    expect(store.getState().settings.darkMode).toBe(false);
  });

  test("changes to dark mode", () => {
    store.dispatch(toggleTheme());

    expect(store.getState().settings.darkMode).toBe(true);
  });

  test("changes back to light mode", () => {
    store.dispatch(toggleTheme());
    store.dispatch(toggleTheme());

    expect(store.getState().settings.darkMode).toBe(false);
  });
});