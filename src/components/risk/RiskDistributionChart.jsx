import {
  Paper,
  Typography,
} from "@mui/material";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

const data = [
  {
    level: "Low",
    count: 8,
  },
  {
    level: "Medium",
    count: 15,
  },
  {
    level: "High",
    count: 10,
  },
  {
    level: "Critical",
    count: 5,
  },
];

const RiskDistributionChart = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography
        variant="h6"
        gutterBottom
      >
        Risk Distribution
      </Typography>

      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="level" />

          <YAxis />

          <Tooltip />

          <Legend />

          <Bar
            dataKey="count"
            fill="#1976d2"
          />
        </BarChart>
      </ResponsiveContainer>
    </Paper>
  );
};

export default RiskDistributionChart;