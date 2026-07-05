import {
  Paper,
  Typography,
  FormControlLabel,
  Checkbox,
  Stack,
} from "@mui/material";

const NotificationSettings = () => {
  return (
    <Paper elevation={0}>
      <Typography
        variant="h6"
        mb={3}
      >
        Preferences
      </Typography>

      <Stack spacing={2}>
        <FormControlLabel
          control={<Checkbox defaultChecked />}
          label="Email Notifications"
        />

        <FormControlLabel
          control={<Checkbox />}
          label="SMS Notifications"
        />

        <FormControlLabel
          control={<Checkbox defaultChecked />}
          label="Push Notifications"
        />
      </Stack>
    </Paper>
  );
};

export default NotificationSettings;