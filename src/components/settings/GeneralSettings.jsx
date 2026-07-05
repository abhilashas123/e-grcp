import {
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
} from "@mui/material";

const GeneralSettings = () => {
  return (
    <Paper elevation={0}>
      <Typography
        variant="h6"
        mb={3}
      >
        Profile Information
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Full Name"
            defaultValue="Administrator"
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Email"
            defaultValue="admin@egrcp.com"
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Role"
            defaultValue="Administrator"
          />
        </Grid>
      </Grid>

      <Button
        variant="contained"
        sx={{ mt: 3 }}
      >
        Save Changes
      </Button>
    </Paper>
  );
};

export default GeneralSettings;