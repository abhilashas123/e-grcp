import {
  Grid,
  Paper,
  Typography,
} from "@mui/material";

const OverviewTab = ({ request }) => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="subtitle2">
            Request ID
          </Typography>

          <Typography sx={{ mb: 2 }}>
            {request.id}
          </Typography>

          <Typography variant="subtitle2">
            Item Name
          </Typography>

          <Typography sx={{ mb: 2 }}>
            {request.itemName}
          </Typography>

          <Typography variant="subtitle2">
            Department
          </Typography>

          <Typography>
            {request.department}
          </Typography>
        </Paper>
      </Grid>

      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="subtitle2">
            Vendor
          </Typography>

          <Typography sx={{ mb: 2 }}>
            {request.vendor}
          </Typography>

          <Typography variant="subtitle2">
            Amount
          </Typography>

          <Typography sx={{ mb: 2 }}>
            ₹{request.amount.toLocaleString()}
          </Typography>

          <Typography variant="subtitle2">
            Status
          </Typography>

          <Typography sx={{ mb: 2 }}>
            {request.status}
          </Typography>

          <Typography variant="subtitle2">
            Requested By
          </Typography>

          <Typography sx={{ mb: 2 }}>
            {request.requestedBy}
          </Typography>

          <Typography variant="subtitle2">
            Request Date
          </Typography>

          <Typography>
            {request.requestDate}
          </Typography>
        </Paper>
      </Grid>
    </Grid>
  );
};

export default OverviewTab;