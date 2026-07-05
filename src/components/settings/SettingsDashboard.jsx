import { useState } from "react";

import {
  Paper,
  Tabs,
  Tab,
  Box,
} from "@mui/material";

import GeneralSettings from "./GeneralSettings";
import ThemeSettings from "./ThemeSettings";
import NotificationSettings from "./NotificationSettings";
import SecuritySettings from "./SecuritySettings";

const SettingsDashboard = () => {
  const [value, setValue] = useState(0);

  return (
    <Paper sx={{ p: 3 }}>
      <Tabs
        value={value}
        onChange={(e, newValue) =>
          setValue(newValue)
        }
      >
        <Tab label="Profile" />
        <Tab label="Theme" />
        <Tab label="Preferences" />
        <Tab label="Security" />
      </Tabs>

      <Box sx={{ mt: 3 }}>
        {value === 0 && (
          <GeneralSettings />
        )}

        {value === 1 && (
          <ThemeSettings />
        )}

        {value === 2 && (
          <NotificationSettings />
        )}

        {value === 3 && (
          <SecuritySettings />
        )}
      </Box>
    </Paper>
  );
};

export default SettingsDashboard;