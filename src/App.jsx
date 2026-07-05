import { ThemeProvider, CssBaseline } from "@mui/material";
import { useSelector } from "react-redux";

import AppRoutes from "./routes/AppRoutes";
import { lightTheme, darkTheme} from "./theme";

function App() {
  const darkMode = useSelector(
    (state) => state.settings.darkMode
  );

  return (
    <ThemeProvider
      theme={darkMode ? darkTheme : lightTheme}
    >
      <CssBaseline />
      <AppRoutes />
    </ThemeProvider>
  );
}

export default App;