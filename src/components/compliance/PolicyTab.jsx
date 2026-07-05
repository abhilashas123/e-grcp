import { Paper, Typography } from "@mui/material";

const PolicyTab = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Policy Information
      </Typography>

      <Typography>
        Procurement Policy
      </Typography>

      <Typography sx={{ mt: 2 }}>
        This policy defines procurement procedures and approval guidelines.
      </Typography>
    </Paper>
  );
};

export default PolicyTab;