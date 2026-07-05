import { Paper, Typography } from "@mui/material";

const SummaryTab = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Report Summary
      </Typography>

      <Typography>
        Procurement Report
      </Typography>

      <Typography sx={{ mt: 2 }}>
        This report summarizes procurement activities and their current status.
      </Typography>
    </Paper>
  );
};

export default SummaryTab;