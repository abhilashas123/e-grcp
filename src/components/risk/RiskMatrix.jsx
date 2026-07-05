import {
  Paper,
  Typography,
  Grid,
  Box,
} from "@mui/material";

const matrix = [
  ["Low", "Low", "Medium"],
  ["Low", "Medium", "High"],
  ["Medium", "High", "Critical"],
];

const getColor = (value) => {
  switch (value) {
    case "Low":
      return "#4CAF50";

    case "Medium":
      return "#FFC107";

    case "High":
      return "#FF9800";

    case "Critical":
      return "#F44336";

    default:
      return "#E0E0E0";
  }
};

const RiskMatrix = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography
        variant="h6"
        gutterBottom
      >
        Risk Matrix
      </Typography>

      <Grid container spacing={1}>
        {matrix.map((row, rowIndex) =>
          row.map((item, colIndex) => (
            <Grid
              item
              xs={4}
              key={`${rowIndex}-${colIndex}`}
            >
              <Box
                sx={{
                  backgroundColor: getColor(item),
                  color: "#fff",
                  height: 80,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: 2,
                  fontWeight: "bold",
                }}
              >
                {item}
              </Box>
            </Grid>
          ))
        )}
      </Grid>
    </Paper>
  );
};

export default RiskMatrix;