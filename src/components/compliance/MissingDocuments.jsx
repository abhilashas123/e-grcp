import {
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

const documents = [
  {
    vendor: "ABC Technologies",
    document: "GST Certificate",
  },
  {
    vendor: "XYZ Pvt Ltd",
    document: "ISO 27001 Certificate",
  },
  {
    vendor: "Global Suppliers",
    document: "PAN Card",
  },
];

const MissingDocuments = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Missing Documents
      </Typography>

      <List>
        {documents.map((item, index) => (
          <ListItem key={index}>
            <ListItemText
              primary={item.vendor}
              secondary={item.document}
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default MissingDocuments;