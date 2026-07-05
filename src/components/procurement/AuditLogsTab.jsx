import { Paper, Typography } from "@mui/material";

const AuditLogsTab = ({ request }) => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Audit Logs
      </Typography>

      <Typography>
        Request <strong>{request.id}</strong> was created on{" "}
        <strong>{request.requestDate}</strong>.
      </Typography>

      <Typography sx={{ mt: 2 }}>
        Last updated by Procurement Department.
      </Typography>
    </Paper>
  );
};

export default AuditLogsTab;