import { createTheme } from "@mui/material/styles";

const darkTheme = createTheme({
  palette: {
    mode: "dark",

    primary: {
      main: "#42A5F5",
    },

    secondary: {
      main: "#90A4AE",
    },

    success: {
      main: "#66BB6A",
    },

    warning: {
      main: "#FFA726",
    },

    error: {
      main: "#EF5350",
    },

    background: {
      default: "#121212",
      paper: "#1E1E1E",
    },

    text: {
      primary: "#FFFFFF",
      secondary: "#B0BEC5",
    },
  },

  typography: {
    fontFamily: "Roboto, sans-serif",

    h4: {
      fontWeight: 700,
    },

    h5: {
      fontWeight: 600,
    },

    h6: {
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 10,
  },
});

export default darkTheme;