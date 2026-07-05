import {
  Paper,
  Typography,
  FormControlLabel,
  Switch,
  Stack,
} from "@mui/material";

import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../../features/settings/settingsSlice";
const ThemeSettings = () => {
  const dispatch = useDispatch();

  const darkMode = useSelector(
    (state) => state.settings.darkMode
  );

  const handleThemeChange = () => {
    dispatch(toggleTheme());
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" mb={3}>
        Theme Settings
      </Typography>

      <Stack spacing={2}>
        <FormControlLabel
          control={
            <Switch
              checked={darkMode}
              onChange={handleThemeChange}
            />
          }
          label={
            darkMode
              ? "Dark Theme"
              : "Light Theme"
          }
        />
      </Stack>
    </Paper>
  );
};

export default ThemeSettings;