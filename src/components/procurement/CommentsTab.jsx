import { Paper, Typography } from "@mui/material";

const CommentsTab = ({ request }) => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Comments
      </Typography>

      <Typography>
        Procurement request <strong>{request.id}</strong> is currently{" "}
        <strong>{request.status}</strong>.
      </Typography>

      <Typography sx={{ mt: 2 }}>
        No additional comments available.
      </Typography>
    </Paper>
  );
};

export default CommentsTab;