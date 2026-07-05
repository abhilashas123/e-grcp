import {
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

const activities = [
  {
    user: "Admin",
    action: "Approved Procurement Request",
  },
  {
    user: "Manager",
    action: "Uploaded Vendor Document",
  },
  {
    user: "Auditor",
    action: "Generated Audit Report",
  },
];

const UserActivities = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        User Activities
      </Typography>

      <List>
        {activities.map((activity, index) => (
          <ListItem key={index}>
            <ListItemText
              primary={activity.user}
              secondary={activity.action}
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default UserActivities;