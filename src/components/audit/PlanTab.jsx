import { Paper, Typography } from "@mui/material";

const PlanTab = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Audit Plan
      </Typography>

      <Typography>
        Annual Procurement Audit
      </Typography>

      <Typography sx={{ mt: 2 }}>
        Review procurement activities and vendor documentation.
      </Typography>
    </Paper>
  );
};

export default PlanTab;