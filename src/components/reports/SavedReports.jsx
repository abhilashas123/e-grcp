import {
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

const reports = [
  "Monthly Procurement Report",
  "Vendor Performance Report",
  "Risk Assessment Report",
  "Compliance Report",
];

const SavedReports = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" mb={2}>
        Saved Reports
      </Typography>

      <List>
        {reports.map((report) => (
          <ListItem key={report}>
            <ListItemText primary={report} />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default SavedReports;