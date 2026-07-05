import { Paper, Typography } from "@mui/material";

const ReportsTab = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Audit Report
      </Typography>

      <Typography>
        Audit completed successfully with minor observations.
      </Typography>

      <Typography sx={{ mt: 2 }}>
        Final report approved by Internal Audit Team.
      </Typography>
    </Paper>
  );
};

export default ReportsTab;