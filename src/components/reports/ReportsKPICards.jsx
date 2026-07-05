import {
  Card,
  CardContent,
  Grid,
  Typography
} from "@mui/material";

const cards = [
  {
    title: "Total Reports",
    value: 24
  },
  {
    title: "Generated",
    value: 20
  },
  {
    title: "Scheduled",
    value: 3
  },
  {
    title: "Pending",
    value: 1
  }
];

const ReportsKPICards = () => {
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

export default ReportsKPICards;