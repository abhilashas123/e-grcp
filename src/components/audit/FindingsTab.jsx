import { Paper, Typography } from "@mui/material";

const FindingsTab = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Audit Findings
      </Typography>

      <Typography>
        Missing vendor compliance certificates.
      </Typography>

      <Typography sx={{ mt: 2 }}>
        Procurement records require documentation updates.
      </Typography>
    </Paper>
  );
};

export default FindingsTab;