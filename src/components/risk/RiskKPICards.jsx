import {
  Card,
  CardContent,
  Grid,
  Typography
} from "@mui/material";

const cards = [
  {
    title: "Total Risks",
    value: 24
  },
  {
    title: "High Risks",
    value: 5
  },
  {
    title: "Medium Risks",
    value: 11
  },
  {
    title: "Low Risks",
    value: 8
  }
];

const RiskKPICards = () => {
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

export default RiskKPICards;