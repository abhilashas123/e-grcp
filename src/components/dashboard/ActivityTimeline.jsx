import {
  List,
  ListItem,
  ListItemText,
  Paper,
  Typography,
} from "@mui/material";

const activities = [
  "Procurement PR001 Approved",
  "Vendor Dell Added",
  "Risk R005 Identified",
  "Compliance Report Generated",
  "Procurement PR009 Submitted",
];

const ActivityTimeline = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" mb={2}>
        Activity Timeline
      </Typography>

      <List>
        {activities.map((activity, index) => (
          <ListItem key={index}>
            <ListItemText primary={activity} />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default ActivityTimeline;