import { Paper, Typography } from "@mui/material";

const DashboardSummary = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Dashboard Summary
      </Typography>

      <Typography>
        Welcome to the e-GRCP Dashboard.
      </Typography>

      <Typography sx={{ mt: 2 }}>
        Use the sidebar to manage Procurement, Vendors,
        Risk, Compliance, Audit, Reports, and Settings.
      </Typography>
    </Paper>
  );
};

export default DashboardSummary;