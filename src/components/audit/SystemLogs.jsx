import {
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

const logs = [
  {
    time: "09:15 AM",
    event: "User Login",
  },
  {
    time: "09:45 AM",
    event: "Vendor Updated",
  },
  {
    time: "10:20 AM",
    event: "Audit Report Generated",
  },
  {
    time: "11:05 AM",
    event: "Compliance Record Updated",
  },
];

const SystemLogs = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        System Logs
      </Typography>

      <List>
        {logs.map((log, index) => (
          <ListItem key={index}>
            <ListItemText
              primary={log.event}
              secondary={log.time}
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default SystemLogs;