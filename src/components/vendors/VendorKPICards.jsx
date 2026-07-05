import {
  Card,
  CardContent,
  Grid,
  Typography
} from "@mui/material";

const cards = [
  {
    title: "Total Vendors",
    value: 48
  },
  {
    title: "Active Vendors",
    value: 42
  },
  {
    title: "High Risk",
    value: 3
  },
  {
    title: "Pending Review",
    value: 5
  }
];

const VendorKPICards = () => {
  return (
    <Grid container spacing={3}>
      {cards.map((card) => (
        <Grid
          key={card.title}
          size={{ xs: 12, sm: 6, md: 3 }}
        >
          <Card>
            <CardContent>
              <Typography color="text.secondary">
                {card.title}
              </Typography>

              <Typography
                variant="h4"
                fontWeight={700}
              >
                {card.value}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default VendorKPICards;