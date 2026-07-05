import { Paper, Typography } from "@mui/material";

const CorrectiveActionTab = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Corrective Actions
      </Typography>

      <Typography>
        Update vendor documents and verify compliance records.
      </Typography>

      <Typography sx={{ mt: 2 }}>
        Target Completion: 30 June 2026
      </Typography>
    </Paper>
  );
};

export default CorrectiveActionTab;