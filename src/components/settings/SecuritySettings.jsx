import {
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
} from "@mui/material";

const SecuritySettings = () => {
  return (
    <Paper elevation={0}>
      <Typography
        variant="h6"
        mb={3}
      >
        Security
      </Typography>

      <Stack spacing={2}>
        <TextField
          type="password"
          label="Current Password"
          fullWidth
        />

        <TextField
          type="password"
          label="New Password"
          fullWidth
        />

        <TextField
          type="password"
          label="Confirm Password"
          fullWidth
        />

        <Button
          variant="contained"
          sx={{ width: 200 }}
        >
          Update Password
        </Button>
      </Stack>
    </Paper>
  );
};

export default SecuritySettings;