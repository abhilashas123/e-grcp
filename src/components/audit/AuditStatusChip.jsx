import {
  Card,
  CardContent,
  Grid,
  Typography
} from "@mui/material";

const cards = [
  {
    title: "Audit Plans",
    value: 14
  },
  {
    title: "Findings",
    value: 26
  },
  {
    title: "Reports",
    value: 12
  },
  {
    title: "Corrective Actions",
    value: 8
  }
];

const AuditKPICards = () => {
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

export default AuditKPICards;