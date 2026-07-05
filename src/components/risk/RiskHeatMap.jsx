import {
  Paper,
  Typography,
  Grid,
  Box,
} from "@mui/material";

const heatMapData = [
  [1, 2, 3, 4],
  [2, 3, 4, 3],
  [3, 4, 4, 2],
  [4, 4, 3, 1],
];

const getColor = (value) => {
  switch (value) {
    case 1:
      return "#4CAF50"; // Green

    case 2:
      return "#FFC107"; // Yellow

    case 3:
      return "#FF9800"; // Orange

    case 4:
      return "#F44336"; // Red

    default:
      return "#E0E0E0";
  }
};

const RiskHeatMap = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography
        variant="h6"
        gutterBottom
      >
        Risk Heat Map
      </Typography>

      <Grid container spacing={1}>
        {heatMapData.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <Grid
              item
              xs={3}
              key={`${rowIndex}-${colIndex}`}
            >
              <Box
                sx={{
                  height: 70,
                  borderRadius: 2,
                  bgcolor: getColor(cell),
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  color: "#fff",
                  fontWeight: "bold",
                  fontSize: 18,
                }}
              >
                {cell}
              </Box>
            </Grid>
          ))
        )}
      </Grid>
    </Paper>
  );
};

export default RiskHeatMap;