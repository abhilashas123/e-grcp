import { Paper, Typography } from "@mui/material";

const RegulationTab = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Regulatory Requirement
      </Typography>

      <Typography>
        ISO 37001
      </Typography>

      <Typography sx={{ mt: 2 }}>
        Organization must follow anti-bribery management system requirements.
      </Typography>
    </Paper>
  );
};

export default RegulationTab;