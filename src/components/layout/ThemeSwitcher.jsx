import { IconButton, Tooltip } from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../../features/settings/settingsSlice";

const ThemeSwitcher = () => {
  const dispatch = useDispatch();

  const darkMode = useSelector(
    (state) => state.settings.darkMode
  );

  return (
    <Tooltip title="Change Theme">
      <IconButton
        color="inherit"
        onClick={() => dispatch(toggleTheme())}
      >
        {darkMode ? (
          <LightModeIcon />
        ) : (
          <DarkModeIcon />
        )}
      </IconButton>
    </Tooltip>
  );
};

export default ThemeSwitcher;