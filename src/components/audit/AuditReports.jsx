import {
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

const reports = [
  {
    id: "REP-001",
    name: "Quarterly Procurement Audit",
    status: "Completed",
  },
  {
    id: "REP-002",
    name: "Vendor Compliance Report",
    status: "In Progress",
  },
  {
    id: "REP-003",
    name: "Risk Assessment Report",
    status: "Pending",
  },
];

const AuditReports = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Audit Reports
      </Typography>

      <List>
        {reports.map((report) => (
          <ListItem key={report.id}>
            <ListItemText
              primary={report.name}
              secondary={`${report.id} • ${report.status}`}
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default AuditReports;