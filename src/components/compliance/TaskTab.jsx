import { Paper, Typography } from "@mui/material";

const TaskTab = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Compliance Task
      </Typography>

      <Typography>
        Annual Compliance Review
      </Typography>

      <Typography sx={{ mt: 2 }}>
        Review policies and ensure regulatory compliance before the due date.
      </Typography>
    </Paper>
  );
};

export default TaskTab;