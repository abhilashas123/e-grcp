import { Paper, Typography } from "@mui/material";

const ReportTab = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Compliance Report
      </Typography>

      <Typography>
        Latest audit completed successfully.
      </Typography>

      <Typography sx={{ mt: 2 }}>
        Compliance status is satisfactory with no major observations.
      </Typography>
    </Paper>
  );
};

export default ReportTab;