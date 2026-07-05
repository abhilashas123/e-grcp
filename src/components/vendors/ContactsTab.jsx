import {
  List,
  ListItem,
  ListItemText,
  Paper
} from "@mui/material";

const ContactsTab = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <List>
        <ListItem>
          <ListItemText
            primary="Rahul Sharma"
            secondary="rahul@dell.com"
          />
        </ListItem>
      </List>
    </Paper>
  );
};

export default ContactsTab;