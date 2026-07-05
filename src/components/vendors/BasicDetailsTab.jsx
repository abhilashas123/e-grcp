import {
  Grid,
  Paper,
  Typography
} from "@mui/material";

const BasicDetailsTab = () => {
  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, md: 6 }}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="subtitle2">
            Vendor ID
          </Typography>

          <Typography sx={{ mb: 2 }}>
            V001
          </Typography>

          <Typography variant="subtitle2">
            Vendor Name
          </Typography>

          <Typography sx={{ mb: 2 }}>
            Dell Technologies
          </Typography>

          <Typography variant="subtitle2">
            Category
          </Typography>

          <Typography>
            IT
          </Typography>
        </Paper>
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="subtitle2">
            Status
          </Typography>

          <Typography sx={{ mb: 2 }}>
            Active
          </Typography>

          <Typography variant="subtitle2">
            Country
          </Typography>

          <Typography>
            India
          </Typography>
        </Paper>
      </Grid>
    </Grid>
  );
};

export default BasicDetailsTab;