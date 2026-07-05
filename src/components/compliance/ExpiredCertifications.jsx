import {
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

const certifications = [
  {
    vendor: "ABC Technologies",
    certificate: "ISO 9001",
    expired: "15 Jun 2026",
  },
  {
    vendor: "XYZ Pvt Ltd",
    certificate: "MSME Certificate",
    expired: "28 May 2026",
  },
  {
    vendor: "Global Suppliers",
    certificate: "Trade License",
    expired: "10 Apr 2026",
  },
];

const ExpiredCertifications = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Expired Certifications
      </Typography>

      <List>
        {certifications.map((item, index) => (
          <ListItem key={index}>
            <ListItemText
              primary={item.vendor}
              secondary={`${item.certificate} • Expired: ${item.expired}`}
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default ExpiredCertifications;