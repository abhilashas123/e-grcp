import { Button, Paper, Typography } from "@mui/material";

const DownloadTab = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Download Report
      </Typography>

      <Button variant="contained">
        Download PDF
      </Button>
    </Paper>
  );
};

export default DownloadTab;