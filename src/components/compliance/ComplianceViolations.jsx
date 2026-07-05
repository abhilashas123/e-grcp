import {
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

const violations = [
  {
    id: "C001",
    title: "Late Vendor Registration",
  },
  {
    id: "C002",
    title: "Policy Not Followed",
  },
  {
    id: "C003",
    title: "Missing Approval",
  },
];

const ComplianceViolations = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Compliance Violations
      </Typography>

      <List>
        {violations.map((item) => (
          <ListItem key={item.id}>
            <ListItemText
              primary={item.title}
              secondary={item.id}
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default ComplianceViolations;