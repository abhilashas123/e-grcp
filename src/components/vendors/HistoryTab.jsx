import {
  List,
  ListItem,
  ListItemText,
  Paper
} from "@mui/material";

const HistoryTab = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <List>
        <ListItem>
          <ListItemText
            primary="Vendor Registered"
            secondary="12 January 2025"
          />
        </ListItem>

        <ListItem>
          <ListItemText
            primary="Profile Updated"
            secondary="18 June 2026"
          />
        </ListItem>
      </List>
    </Paper>
  );
};

export default HistoryTab;