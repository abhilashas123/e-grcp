import {
  Card,
  CardContent,
  Grid,
  Typography
} from "@mui/material";

const cards = [
  {
    title: "Policies",
    value: 18
  },
  {
    title: "Regulations",
    value: 12
  },
  {
    title: "Open Tasks",
    value: 6
  },
  {
    title: "Reports",
    value: 9
  }
];

const ComplianceKPICards = () => {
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

export default ComplianceKPICards;