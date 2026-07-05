import { Paper, Typography } from "@mui/material";

const DataTab = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Report Data
      </Typography>

      <Typography>
        Total Records : 245
      </Typography>

      <Typography>
        Generated Date : 20 June 2026
      </Typography>

      <Typography>
        Status : Generated
      </Typography>
    </Paper>
  );
};

export default DataTab;