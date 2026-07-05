import {
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

const audits = [
  {
    id: "AUD-001",
    title: "Vendor Compliance Audit",
    date: "12 Jun 2026",
  },
  {
    id: "AUD-002",
    title: "Procurement Audit",
    date: "25 May 2026",
  },
  {
    id: "AUD-003",
    title: "Risk Assessment Audit",
    date: "10 Apr 2026",
  },
];

const AuditHistory = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Audit History
      </Typography>

      <List>
        {audits.map((audit) => (
          <ListItem key={audit.id}>
            <ListItemText
              primary={audit.title}
              secondary={`${audit.id} • ${audit.date}`}
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default AuditHistory;