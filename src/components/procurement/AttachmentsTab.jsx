import {
  List,
  ListItem,
  ListItemText,
  Paper,
} from "@mui/material";

const AttachmentsTab = ({ request }) => {
  return (
    <Paper sx={{ p: 3 }}>
      <List>
        <ListItem>
          <ListItemText
            primary={`${request.id}_Quotation.pdf`}
            secondary="Uploaded by Procurement Team"
          />
        </ListItem>

        <ListItem>
          <ListItemText
            primary={`${request.id}_Approval.pdf`}
            secondary="Approved Document"
          />
        </ListItem>
      </List>
    </Paper>
  );
};

export default AttachmentsTab;