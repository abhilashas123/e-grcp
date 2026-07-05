import {
  List,
  ListItem,
  ListItemText,
  Paper
} from "@mui/material";

const DocumentsTab = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <List>
        <ListItem>
          <ListItemText
            primary="Vendor Agreement.pdf"
            secondary="Uploaded"
          />
        </ListItem>
      </List>
    </Paper>
  );
};

export default DocumentsTab;